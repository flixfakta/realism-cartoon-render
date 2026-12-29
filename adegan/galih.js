// Proof gerak Kang Galih (8 detik): jalan di hujan malam depan warkop, kamera mengikuti.
// VO bos potongan dana desa, mulai di 0,5 dtk. Kata terukur (detik adegan):
// tepuk 1,16 | tangan 1,44 | karungnya 2,14 | belum 2,56 | terlihat 2,70 |
// Bu Lestari 3,70 | menyerahkan 4,26 | tanda terima 4,68 | lima karung 5,12 | aku memotretnya 5,94-6,72
import { kota, hidup } from '../dunia.js';
import { VOL } from '../mulut.js';
export const durasi = 8;
const NASKAH = [
  [0.83, 2.05, 'WARGA *TEPUK* TANGAN,'],
  [2.14, 3.30, 'KARUNGNYA BELUM *TERLIHAT*.'],
  [3.70, 4.62, 'BU LESTARI *MENYERAHKAN*'],
  [4.68, 5.85, 'TANDA TERIMA *LIMA* KARUNG,'],
  [5.94, 7.05, 'AKU *MEMOTRETNYA*.'],
];

export function bangun(E) {
  const K = kota(E), M = E.mulus;
  // Galih berjalan mendekat (z 0,1 -> 1,7), kamera mundur mengikutinya
  const posZ = (s) => 0.1 + 1.6 * M(0.3, 7.4, s);
  const teks = (g, t, x, y, u, warna) => { g.font = `bold ${u}px Judul, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = u * 0.2; g.strokeStyle = 'rgba(20,10,18,.92)'; g.strokeText(t, x, y); g.fillStyle = warna; g.fillText(t, x, y); };
  const subtitle = (g, s) => { const c = NASKAH.find(([a, b]) => s >= a && s < b); if (!c) return; const t = c[2]; let sorot = false; const muncul = 1 - M(c[0], c[0] + 0.16, s);
    let u = 64; g.font = `bold ${u}px Judul`; u = Math.min(u, u * 940 / g.measureText(t.replaceAll('*', '')).width); g.font = `bold ${u}px Judul`;
    const bg = t.split('*'); let x = 540 - g.measureText(bg.join('')).width / 2; const y = 1652 + muncul * 24;
    bg.forEach((b, k) => { if (k) sorot = !sorot; teks(g, b, x, y, u, sorot ? '#ffb020' : '#ffffff'); g.font = `bold ${u}px Judul`; x += g.measureText(b).width; }); };

  return (s) => {
    const z = posZ(s), goyang = Math.abs(Math.sin(s * 6.6)) * 0.016;
    const kamera = { pos: [0.02, 1.72 + goyang, z + 6.1], lihat: [0.10, 1.16 + goyang, z - 1.6], fov: 37 };
    const v = VOL[Math.floor(s * 30)] || 0, mulut = v > 0.12 ? (v > 0.45 ? 1 : 0.5) : 0;
    // verb-sync: tepuk saat "tepuk tangan", bingung saat "belum terlihat",
    // tangan menyerahkan saat "menyerahkan", dua tangan memotret saat "memotretnya",
    // lambai penutup setelah VO selesai. Selain itu tangan turun.
    let kiri = 'turun', kanan = 'turun', wajah = 'santai';
    if (s >= 1.08 && s < 2.05) { kiri = kanan = 'tepuk'; }
    else if (s >= 2.45 && s < 3.35) { wajah = 'bingung'; kiri = 'kepala'; }
    else if (s >= 4.18 && s < 5.15) { kanan = 'tunjuk'; }
    else if (s >= 5.85 && s < 6.95) { kiri = kanan = 'kepala'; }
    else if (s >= 7.05) { kanan = 'lambai'; }
    return { cuaca: 'hujan', kamera, fokus: 6.15, lukis: (g) => subtitle(g, s),
      gerak: (c) => {
        hidup(E, K, s, c);
        K.sorot.visible = K.rel.visible = false;
        K.kereta.position.x = ((-14 + s * 4 + 40) % 60) - 40;
        K.cincin.forEach((m, i) => { const t = Math.floor(s * 6.6 / Math.PI) - i, saat = t * Math.PI / 6.6, umur = (s - saat) / 0.7, ada = saat > 0.3 && saat < 7.4 && umur >= 0 && umur < 1; m.visible = ada; if (ada) { m.position.set(-0.5 + (t % 2 ? 0.14 : -0.14), 0.02, posZ(saat) + 0.05); m.scale.setScalar(0.08 + umur * 0.3); m.material.opacity = 0.45 * (1 - umur); } });
        K.aku.set({ pos: [-0.5, 0, z], jalan: s > 0.3 && s < 7.4, s, bicara: mulut, wajah, kiri, kanan });
        K.ibu.set({ pos: [0.76, 0.52, -3.2], s, wajah: 'santai' });
        K.bapak.set({ pos: [1.26, 0.1, -1.9], s, wajah: 'santai', kiri: 'bawah', kanan: 'pegang' });
      } };
  };
}
