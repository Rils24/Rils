import { ProjectModal } from "@/components/project-modal";

/**
 * Layout (bukan page) agar <dialog> tetap terpasang saat berpindah ke proyek
 * sebelumnya/berikutnya: hanya isinya yang berganti, tanpa kedip.
 */
export default function ProjectModalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProjectModal>{children}</ProjectModal>;
}
