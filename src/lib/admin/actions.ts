"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { ENTITIES, entitySchema, type EntityKey } from "@/lib/admin/entities";
import { translateValues } from "@/lib/admin/translate";
import { createClient } from "@/lib/supabase/server";

export type SaveResult =
  | {
      ok: true;
      id: string;
      /** Kolom _en yang diisi terjemahan otomatis (untuk memperbarui form). */
      translated: Record<string, string | string[]>;
      warning?: string;
    }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export type ActionResult = { ok: true } | { ok: false; error: string };

/** Klien tanpa tipe tabel: nama tabel di sini datang dari registry. */
function untyped(client: unknown) {
  return client as SupabaseClient;
}

function dbError(error: { code?: string; message: string }) {
  if (error.code === "23505") return "Slug sudah dipakai. Gunakan slug lain.";
  if (error.code === "23514")
    return "Ada isian yang tidak memenuhi aturan (mis. tanggal atau panjang teks).";
  if (error.code === "42501")
    return "Akses ditolak. Pastikan akun Anda terdaftar sebagai admin.";
  return `Gagal menyimpan: ${error.message}`;
}

function refreshPublicPages(key: EntityKey) {
  for (const tag of ENTITIES[key].tags) updateTag(tag);
}

/* -------------------------------------------------------------------------- */
/* Terjemahan otomatis                                                        */
/* -------------------------------------------------------------------------- */

type Bilingual = string | string[];

function isEmpty(v: unknown): boolean {
  return (
    v === null ||
    v === undefined ||
    v === "" ||
    (Array.isArray(v) && v.length === 0)
  );
}

function same(a: unknown, b: unknown) {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

function bilingualFields(key: EntityKey) {
  return ENTITIES[key].fields.filter((f) => f.bilingual).map((f) => f.name);
}

/** Terjemahkan `<name>_id` untuk setiap nama; hasil berupa `{ <name>_en: … }`. */
async function translateFields(
  names: string[],
  values: Record<string, unknown>,
): Promise<Record<string, Bilingual>> {
  if (names.length === 0) return {};
  const sources = names.map((n) => values[`${n}_id`] as Bilingual);
  const results = await translateValues(sources);
  return Object.fromEntries(names.map((n, i) => [`${n}_en`, results[i]]));
}

/**
 * Kolom _en yang perlu diterjemahkan saat menyimpan:
 * - versi Inggris masih kosong, atau
 * - versi Indonesia berubah sementara versi Inggris tidak disentuh
 *   (agar tetap sesuai). Versi Inggris yang diedit manual tidak ditimpa.
 */
function namesToTranslate(
  key: EntityKey,
  values: Record<string, unknown>,
  old: Record<string, unknown> | null,
) {
  return bilingualFields(key).filter((n) => {
    const idVal = values[`${n}_id`];
    const enVal = values[`${n}_en`];
    if (isEmpty(idVal)) return false;
    if (isEmpty(enVal)) return true;
    return (
      old !== null &&
      !same(idVal, old[`${n}_id`]) &&
      same(enVal, old[`${n}_en`])
    );
  });
}

/** Tombol "Terjemahkan" di form: isi semua versi Inggris dari versi Indonesia. */
export async function translateRecord(
  key: EntityKey,
  values: Record<string, unknown>,
): Promise<
  | { ok: true; translated: Record<string, Bilingual> }
  | { ok: false; error: string }
> {
  await requireAdmin();
  if (!(key in ENTITIES))
    return { ok: false, error: "Jenis konten tidak dikenal." };
  const names = bilingualFields(key).filter((n) => {
    const v = values[`${n}_id`];
    const valid =
      typeof v === "string" ||
      (Array.isArray(v) && v.every((x) => typeof x === "string"));
    return valid && !isEmpty(v);
  });
  try {
    return { ok: true, translated: await translateFields(names, values) };
  } catch {
    return {
      ok: false,
      error: "Layanan terjemahan sedang tidak bisa dihubungi.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* CRUD generik                                                               */
/* -------------------------------------------------------------------------- */

export async function saveRecord(
  key: EntityKey,
  id: string | null,
  values: unknown,
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  if (!(key in ENTITIES))
    return { ok: false, error: "Jenis konten tidak dikenal." };

  // Validasi ulang di server dengan skema yang sama seperti di browser.
  const parsed = entitySchema(key).safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join(".");
      if (path && !fieldErrors[path]) fieldErrors[path] = issue.message;
    }
    return { ok: false, error: "Periksa kembali isian form.", fieldErrors };
  }

  const record = parsed.data;
  let old: Record<string, unknown> | null = null;
  if (id) {
    const { data: row } = await untyped(supabase)
      .from(key)
      .select("*")
      .eq("id", id)
      .maybeSingle();
    old = (row as Record<string, unknown> | null) ?? null;
  }

  let translated: Record<string, Bilingual> = {};
  let warning: string | undefined;
  try {
    translated = await translateFields(
      namesToTranslate(key, record, old),
      record,
    );
    Object.assign(record, translated);
  } catch {
    warning =
      "Terjemahan otomatis gagal; versi Inggris tidak diperbarui (website memakai versi Indonesia).";
  }

  const table = untyped(supabase).from(key);
  const query = id
    ? table.update(record).eq("id", id).select("id").single()
    : table.insert(record).select("id").single();
  const { data, error } = await query;

  if (error) return { ok: false, error: dbError(error) };

  refreshPublicPages(key);
  return { ok: true, id: (data as { id: string }).id, translated, warning };
}

export async function deleteRecord(
  key: EntityKey,
  id: string,
): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!(key in ENTITIES) || key === "profile") {
    return { ok: false, error: "Jenis konten tidak dikenal." };
  }

  const { error } = await untyped(supabase).from(key).delete().eq("id", id);
  if (error) return { ok: false, error: dbError(error) };

  refreshPublicPages(key);
  return { ok: true };
}

/* -------------------------------------------------------------------------- */
/* Pesan                                                                      */
/* -------------------------------------------------------------------------- */

export async function setMessageRead(
  id: string,
  isRead: boolean,
): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const { error } = await supabase
    .from("messages")
    .update({ is_read: isRead })
    .eq("id", id);
  return error ? { ok: false, error: dbError(error) } : { ok: true };
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("messages").delete().eq("id", id);
  return error ? { ok: false, error: dbError(error) } : { ok: true };
}

/* -------------------------------------------------------------------------- */
/* Login / logout                                                             */
/* -------------------------------------------------------------------------- */

export type LoginState = { error: string | null };

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Email dan password wajib diisi." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email atau password salah." };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "Akun ini belum terdaftar sebagai admin." };
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
