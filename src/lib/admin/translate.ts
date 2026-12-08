import "server-only";

/*
 * Terjemahan otomatis Indonesia → Inggris untuk kolom `_en` di panel admin.
 *
 * Penyedia:
 * - DeepL (bila DEEPL_API_KEY diisi; kunci akun gratis berakhiran ":fx").
 * - Selain itu endpoint publik Google Translate (tanpa kunci). Tidak resmi,
 *   jadi diperlakukan "best effort": gagal → kolom _en dibiarkan apa adanya
 *   dan website memakai versi Indonesia sebagai fallback.
 */

const TIMEOUT_MS = 10_000;

async function deepl(texts: string[], key: string) {
  const host = key.endsWith(":fx") ? "api-free.deepl.com" : "api.deepl.com";
  const res = await fetch(`https://${host}/v2/translate`, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: texts,
      source_lang: "ID",
      target_lang: "EN-US",
      preserve_formatting: true,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`DeepL ${res.status}`);
  const data = (await res.json()) as { translations: { text: string }[] };
  return data.translations.map((t) => t.text);
}

type GoogleResponse = [[string, ...unknown[]][], unknown, string, ...unknown[]];

async function googleRequest(text: string, source: "auto" | "id") {
  const res = await fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=en&dt=t`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ q: text }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  if (!res.ok) throw new Error(`Google Translate ${res.status}`);
  const data = (await res.json()) as GoogleResponse;
  return {
    text: data[0].map((segment) => segment[0]).join(""),
    detected: data[2],
    confidence: typeof data[6] === "number" ? data[6] : 0,
  };
}

async function googleOne(text: string) {
  // Teks yang sudah berbahasa Inggris (mis. "Web Developer Intern") dibiarkan.
  // Selain itu sumber dipaksa "id": deteksi otomatis kadang salah (mis.
  // "Ketua" terdeteksi Melayu → "Chief").
  const auto = await googleRequest(text, "auto");
  // Ambang 0,85: "Sistem ERP Time Language Center" terdeteksi Inggris 0,67.
  if (auto.detected === "en" && auto.confidence >= 0.85) return text;
  if (auto.detected === "id") return auto.text;
  return (await googleRequest(text, "id")).text;
}

/**
 * Baris yang terpotong di tengah kalimat (baris berikutnya diawali huruf
 * kecil) digabung dulu, agar tidak diterjemahkan sebagai dua potongan.
 */
function unwrap(text: string) {
  return text.replace(/([^\n.!?:;])[ \t]*\n(?=[ \t]*[a-z])/g, "$1 ");
}

const SMALL_ID = new Set([
  "dan",
  "atau",
  "di",
  "ke",
  "dari",
  "untuk",
  "dengan",
  "yang",
  "&",
]);
const SMALL_EN = new Set([
  "a",
  "an",
  "and",
  "or",
  "of",
  "the",
  "in",
  "on",
  "at",
  "to",
  "for",
  "with",
  "by",
  "&",
]);

/** Judul pendek bergaya Title Case ("Analisis Data") → hasil juga Title Case. */
function keepTitleCase(source: string, out: string) {
  const words = source.trim().split(/\s+/);
  if (source.includes("\n") || words.length > 8) return out;
  const titled = words.every(
    (w) => SMALL_ID.has(w.toLowerCase()) || !/^\p{Ll}/u.test(w),
  );
  if (!titled) return out;
  return out
    .split(" ")
    .map((w, i) =>
      i > 0 && SMALL_EN.has(w.toLowerCase())
        ? w.toLowerCase()
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}

/** Terjemahkan beberapa teks sekaligus; urutan hasil = urutan masukan. */
export async function translateTexts(texts: string[]): Promise<string[]> {
  if (texts.length === 0) return [];
  const key = process.env.DEEPL_API_KEY;
  const out = key
    ? await deepl(texts, key)
    : await Promise.all(texts.map(googleOne));
  return out.map((text, i) => keepTitleCase(texts[i], text.trim()));
}

/**
 * Terjemahkan nilai field: string biasa, atau daftar (field "lines") yang
 * diterjemahkan per baris dalam satu permintaan.
 */
export async function translateValues(
  values: (string | string[])[],
): Promise<(string | string[])[]> {
  const texts = values.map((v) =>
    Array.isArray(v) ? v.join("\n") : unwrap(v),
  );
  const out = await translateTexts(texts);
  return values.map((v, i) => {
    const text = out[i].trim();
    if (!Array.isArray(v)) return text;
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  });
}
