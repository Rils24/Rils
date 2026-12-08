import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntityForm } from "@/components/admin/entity-form";
import { PageHeader } from "@/components/admin/page-header";
import { getCategoryOptions } from "@/lib/admin/data";
import {
  ENTITIES,
  adminPath,
  entityFromSegment,
  toFormValues,
} from "@/lib/admin/entities";
import AdminPanelLoading from "../../loading";

export async function generateMetadata({
  params,
}: PageProps<"/admin/[entity]/new">): Promise<Metadata> {
  const key = entityFromSegment((await params).entity);
  return {
    title: key ? `Tambah ${ENTITIES[key].singular}` : "Tidak ditemukan",
  };
}

async function NewEntityContent({
  params,
}: Pick<PageProps<"/admin/[entity]/new">, "params">) {
  const key = entityFromSegment((await params).entity);
  if (!key) notFound();
  const entity = ENTITIES[key];
  const categoryOptions =
    key === "projects" ? await getCategoryOptions() : undefined;

  return (
    <>
      <PageHeader
        title={`Tambah ${entity.singular}`}
        back={{ href: adminPath(key), label: entity.label }}
      />
      <EntityForm
        entityKey={key}
        id={null}
        initialValues={toFormValues(key, null)}
        categoryOptions={categoryOptions}
      />
    </>
  );
}

export default function NewEntityPage({
  params,
}: PageProps<"/admin/[entity]/new">) {
  return (
    <Suspense fallback={<AdminPanelLoading />}>
      <NewEntityContent params={params} />
    </Suspense>
  );
}
