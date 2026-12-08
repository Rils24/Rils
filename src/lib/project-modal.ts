/**
 * id judul pop-up proyek; unik per proyek karena Next menyimpan halaman
 * sebelumnya (tersembunyi) di DOM, jadi id yang sama bisa muncul dua kali.
 * Dipakai server (judul) dan client (aria-labelledby <dialog>).
 */
export function modalTitleId(slug: string) {
  return `project-modal-title-${slug}`;
}
