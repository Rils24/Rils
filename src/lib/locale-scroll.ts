/*
 * Mempertahankan posisi baca saat ganti bahasa.
 *
 * `app/[locale]/layout.tsx` adalah root layout, jadi /id → /en selalu full
 * page load (aturan Next.js untuk perpindahan antar-root layout). Sebelum
 * pindah, kita catat elemen "jangkar" yang sedang dibaca (section/heading
 * terdalam di tepi atas layar) beserta posisi relatif di dalamnya; setelah
 * halaman bahasa baru dimuat, skrip inline di akhir <body> menggulir ke
 * jangkar yang sama. Posisi relatif (bukan piksel) dipakai karena panjang
 * teks ID dan EN berbeda.
 */

const KEY = "locale-scroll";
const SELECTOR =
  "main section, main article, main header, main h1, main h2, main h3, main li, footer";
/** Tinggi navbar tetap; tepi atas area baca. */
const TOP = 88;

type Saved = {
  /** Indeks jangkar di antara elemen SELECTOR, -1 bila tidak ada. */
  i: number;
  /** Jumlah elemen SELECTOR, untuk memastikan struktur halaman sama. */
  n: number;
  /** Posisi relatif di dalam jangkar (0–1). */
  r: number;
  /** Cadangan: posisi relatif terhadap seluruh halaman (0–1). */
  f: number;
  t: number;
};

export function saveLocaleScroll() {
  try {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY < 1) return;

    const nodes = Array.from(document.querySelectorAll(SELECTOR));
    let best = -1;
    let bestHeight = Infinity;
    nodes.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= TOP && rect.bottom > TOP && rect.height < bestHeight) {
        best = idx;
        bestHeight = rect.height;
      }
    });

    let r = 0;
    if (best >= 0) {
      const rect = nodes[best].getBoundingClientRect();
      r = rect.height > 0 ? (TOP - rect.top) / rect.height : 0;
    }

    const saved: Saved = {
      i: best,
      n: nodes.length,
      r,
      f: max > 0 ? window.scrollY / max : 0,
      t: Date.now(),
    };
    sessionStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // sessionStorage bisa diblokir (mode privat tertentu): abaikan.
  }
}

/**
 * Skrip inline (dijalankan sebelum hidrasi, di akhir <body>) agar halaman
 * langsung tampil di posisi yang sama tanpa terlihat melompat dari atas.
 * Dikoreksi sekali lagi setelah font/gambar selesai dimuat, selama
 * pengunjung belum menggulir sendiri.
 */
export const restoreLocaleScrollScript = `(function(){try{
var s=sessionStorage.getItem(${JSON.stringify(KEY)});if(!s)return;
sessionStorage.removeItem(${JSON.stringify(KEY)});
var d=JSON.parse(s);if(Date.now()-d.t>15000)return;
var moved=false;
function go(){if(moved)return;var y;
var c=document.querySelectorAll(${JSON.stringify(SELECTOR)});
if(d.i>=0&&c.length===d.n&&c[d.i]){var b=c[d.i].getBoundingClientRect();y=b.top+window.scrollY+d.r*b.height-${TOP};}
else{y=d.f*(document.documentElement.scrollHeight-window.innerHeight);}
window.scrollTo({top:Math.max(0,y),behavior:"instant"});}
go();
["wheel","touchstart","keydown"].forEach(function(e){addEventListener(e,function(){moved=true},{once:true,passive:true});});
if(document.fonts)document.fonts.ready.then(go);
addEventListener("load",go,{once:true});
}catch(e){}})();`;
