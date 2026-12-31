// Episode warkop hub: Helm Ucup Menangis (bos pilih 31 Des 2026).
// Cast terkunci Galih, Laras, Rian, Bang Ucup + kuntilanak seram.
// Tiga suara: narasi Galih, dialog cowok (Ucup), dialog cewek (Laras/kunti).
// Timing mengikuti VO bos terukur (audio/helm-ucup-timing.json).
export const durasi = 20; // PROOF GERAK segmen 0-20
// batas klip (detik) hasil rakit VO; diperbarui dari timing terukur
const T = { n01: 0, f01: 5.5, n02: 6.66, m01: 8.64, n03: 10.38, m02: 27.38, n04: 34.96, m03: 54.28, n05: 56.96, f02: 63.26, n06: 64.94, m04: 73.64, n07: 77.35, akhir: 81.35 };
const CAPTION = [
  [T.n01, T.n01 + 2.2, 'HELM UCUP *MENANGIS*'],
  [T.n01 + 2.2, T.f01, 'UCUPNYA MALAH *NGAKAK*'],
  [T.f01, T.n02, '"ITU SUARA *NANGIS*!"'],
  [T.n02, T.m01, 'UCUP *MENGUSAP* HELMNYA'],
  [T.m01, T.n03, '"HELMKU LAGI LATIHAN *DRAMA*"'],
  [T.n03, T.n03 + 5, 'RIAN *MENUKAR* HELM UCUP'],
  [T.n03 + 5, T.n03 + 10, 'HELM UCUP TETAP *MENETES*'],
  [T.n03 + 10, T.m02, 'LABEL: SARI, GANG KENANGA *NOMOR TUJUH*'],
  [T.m02, T.n04, '"DI TENGAH JEMBATAN, DIA *HILANG*"'],
  [T.n04, T.n04 + 6, 'TANGISNYA MAKIN *KERAS*'],
  [T.n04 + 6, T.n04 + 12, 'KUNTILANAK *MENUNJUK* GANG GELAP'],
  [T.n04 + 12, T.m03, 'UCUP *MELETAKKAN* HELM DI PAGAR'],
  [T.m03, T.n05, '"SAYA ANTAR SAMPAI *RUMAH*"'],
  [T.n05, T.f02, 'KUNTILANAK *MENGAMBIL* HELMNYA'],
  [T.f02, T.n06, '"TERIMA *KASIH*"'],
  [T.n06, T.m04, 'DIA MENUNGGU HELMNYA *DIANTAR PULANG*'],
  [T.m04, T.n07, '"ALAMATNYA SAYA TANYA *DULU*"'],
  [T.n07, T.akhir, 'KAMU *ANTAR* ATAU TINGGAL?'],
];
export function bangun(E) {
  const M = E.mulus, THREE = E.THREE;
  E.lantai(); // wajib mesin; lantai papan interior di atasnya
  const galih = E.karakter({ rambut: 'pendek', warnaRambut: '#171210', ikatKepala: true, kancing: true, baju: '#f7f3ea', kulit: '#b97a4e', celana: '#27377a', sepatu: '#2b2730', tinggi: 2.0 });
  const rian = E.karakter({ rambut: 'keriting', warnaRambut: '#241a16', baju: '#3a6a8a', kulit: '#a86a42', celana: '#3a3a42', sepatu: '#22202a', tinggi: 1.85 });
  const laras = E.karakter({ rambut: 'kuncir', warnaRambut: '#2a1c16', baju: '#e8a83c', hoodie: '#d1942e', tasSelempang: true, kulit: '#c98a5a', celana: '#40587e', sepatu: '#e8e2d4', tinggi: 1.78, gelas: true });
  const ucup = E.karakter({ rambut: 'jambul', warnaRambut: '#241a16', gigiRenggang: true, baju: '#2a7a4a', jaket: '#1f5c38', dalaman: '#f06828', celana: '#7a6a48', celanaPendek: true, sandal: true, kulit: '#bd7f50', tinggi: 1.8 });
  const kunti = E.karakter({ hantu: 'kuntilanak', tinggi: 1.9, tepi: '#4a7a86' });


  // ---------- interior warkop (revisi verdict bos: kumpul di DALAM) ----------
  // Denah: dinding belakang+rak z=-2.65, Galih penjaga di belakang meja
  // counter z=-1.45, meja panjang z=-0.58 (atas y=0.875), bangku pelanggan
  // z=0.30, pelanggan duduk z=0.34 menghadap meja/Galih. Atap seng di atas
  // semuanya, bohlam gantung hangat. Bahasa set episode ketukan (referensi 9).
  const papanWarna = ['#5e4030', '#654632', '#54382a', '#6a4a34', '#5a3e2c'];
  const kayuMatte = (c) => E.std({ color: c, roughness: 1 });
  const kayuTua = E.std({ color: '#453022', roughness: 1 });
  const kayuMeja = E.std({ color: '#74522f', roughness: 1 });
  const kayuMeja2 = E.std({ color: '#66482a', roughness: 1 });
  const pilihW = (a, i) => a[i % a.length];
  // lantai papan kayu
  for (let i = 0; i < 11; i++)
    E.box(null, 4.55, 0.06, 0.32, kayuMatte(pilihW(['#6a452a', '#5f3d24', '#714a2c'], i)), 0, -0.03, 0.72 - i * 0.34, 0.005);
  E.box(null, 4.55, 0.09, 0.14, kayuTua, 0, -0.015, 0.93, 0.01);
  // dinding belakang papan + balok
  const dindingW = E.grup(null, 0, 0, -2.65);
  for (let i = 0; i < 17; i++)
    E.box(dindingW, 0.2, 3.1, 0.07, kayuMatte(papanWarna[i % papanWarna.length]), -1.68 + i * 0.21, 1.55, 0, 0.006);
  E.box(dindingW, 3.6, 0.12, 0.1, kayuTua, 0, 2.62, 0.03, 0.01);
  E.box(dindingW, 3.6, 0.1, 0.1, kayuTua, 0, 0.55, 0.03, 0.01);
  // dinding samping kanan
  const sampingW = E.grup(null, 2.05, 0, -1.5); sampingW.rotation.y = -Math.PI / 2 + 0.12;
  for (let i = 0; i < 11; i++) E.box(sampingW, 0.2, 3.1, 0.07, kayuMatte(papanWarna[(i + 2) % papanWarna.length]), -1.05 + i * 0.21, 1.55, 0, 0.006);
  // rak dinding + toples/kaleng di belakang Galih
  for (const y of [1.55, 1.95]) {
    E.box(null, 2.6, 0.045, 0.3, kayuMeja, 0.1, y, -2.48, 0.008);
    for (let i = 0; i < 9; i++) {
      const c = pilihW(['#6a3418', '#a8843c', '#44543a', '#6a2a20', '#8a6a34', '#36444e'], i + (y > 1.7 ? 3 : 0));
      const h = 0.2 + ((i * 37) % 10) / 130, x = -0.95 + i * 0.265;
      const isi = E.cyl(null, 0.058, h, E.std({ color: c, roughness: 0.7 }), x, y + 0.025 + h / 2, -2.48, 14);
      const kacaT = E.cyl(null, 0.066, h + 0.045, E.std({ color: '#cfe0e4', roughness: 0.08, transparent: true, opacity: 0.13 }), x, y + 0.025 + (h + 0.045) / 2, -2.48, 14);
      E.tembus.push(kacaT);
      E.cyl(null, 0.07, 0.032, E.cat('#2c2016', 0.6), x, y + 0.06 + h, -2.48, 14);
      E.box(null, 0.07, 0.055, 0.012, E.cat('#d8c8a4', 0.9), x, y + 0.025 + h / 2, -2.395, 0.003);
    }
  }
  // rentengan sachet
  const sachetWarna = ['#c84a34', '#e8b83a', '#4a8a5a', '#3a6a9a', '#d87a3a', '#a83a5a', '#e8e0c8'];
  for (const [rx, n] of [[-1.45, 6], [-1.3, 7], [1.5, 6], [1.65, 7]]) {
    E.cyl(null, 0.004, n * 0.115, E.cat('#2a2018', 0.9), rx, 2.38 - n * 0.0575, -2.56, 5);
    for (let i = 0; i < n; i++)
      E.box(null, 0.085, 0.105, 0.012, E.std({ color: pilihW(sachetWarna, i + rx * 10), roughness: 0.6 }), rx, 2.32 - i * 0.115, -2.56, 0.004);
  }
  // papan nama kecil di dinding
  const papanT = E.kanvas(512, 128, (g, W, H) => {
    g.fillStyle = '#4a3421'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#c8a878'; g.lineWidth = 5; g.strokeRect(9, 9, W - 18, H - 18);
    g.fillStyle = '#f0dcb2'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 58px Judul, sans-serif'; g.fillText('WARKOP GALIH', W / 2, H / 2 + 2);
  });
  E.add(null, new THREE.PlaneGeometry(0.92, 0.23),
    E.std({ map: papanT, roughness: 0.8, emissive: '#ffffff', emissiveMap: papanT, emissiveIntensity: 0.06 }), 0.1, 2.42, -2.6, false);
  // tiang + atap seng miring + balok depan
  for (const [x, z] of [[-1.85, -2.5], [1.85, -2.5], [-1.85, 0.55], [1.85, 0.55]])
    E.box(null, 0.12, 2.85, 0.12, kayuTua, x, 1.42, z, 0.01);
  const atapW = E.grup(null, 0, 2.9, -1.0); atapW.rotation.x = 0.18;
  const sengW = E.std({ color: '#7a5a44', roughness: 0.9, metalness: 0.05 });
  const sengW2 = E.std({ color: '#8c6c52', roughness: 0.9, metalness: 0.05 });
  E.box(atapW, 4.3, 0.05, 3.9, sengW, 0, 0, 0, 0);
  for (let i = 0; i < 32; i++) {
    const c = E.cyl(atapW, 0.035, 3.92, i % 5 === 2 ? sengW2 : sengW, -2.05 + i * 0.132, -0.045, 0, 8);
    c.rotation.x = Math.PI / 2;
  }
  for (const x of [-1.7, -0.85, 0, 0.85, 1.7]) E.box(atapW, 0.09, 0.11, 3.9, kayuTua, x, -0.1, 0, 0.01);
  E.box(null, 4.0, 0.13, 0.13, kayuTua, 0, 2.72, 0.55, 0.01);
  // meja counter panjang (bentuk utama) + bangku pelanggan depan
  const meja = E.grup(null, 0, 0, -0.58);
  for (let i = 0; i < 4; i++) E.box(meja, 2.9, 0.055, 0.21, i % 2 ? kayuMeja : kayuMeja2, 0, 0.845, -0.33 + i * 0.22, 0.008);
  E.box(meja, 2.9, 0.09, 0.06, kayuTua, 0, 0.775, 0.42, 0.008);
  for (const x of [-1.32, -0.45, 0.45, 1.32]) for (const z of [-0.34, 0.34])
    E.box(meja, 0.09, 0.82, 0.09, kayuTua, x, 0.41, z, 0.01);
  E.box(meja, 2.75, 0.07, 0.05, kayuTua, 0, 0.18, 0.34, 0.008);
  E.kontak(meja, 0, 0.015, 0, 3.1, 1.15);
  E.box(null, 2.5, 0.06, 0.3, kayuMeja2, 0, 0.34, 0.30, 0.008);
  for (const x of [-1.1, 0, 1.1]) E.box(null, 0.08, 0.32, 0.24, kayuTua, x, 0.16, 0.30, 0.01);
  E.kontak(null, 0, 0.015, 0.30, 2.7, 0.55);
  // di atas meja: gelas kopi pelanggan, piring gorengan, ketel dekat Galih
  const gelasKopi = (x, z) => {
    const g = E.grup(null, x, 0.875, z);
    E.cyl(g, 0.085, 0.014, E.cat('#d8cfc0', 0.35), 0, 0.008, 0, 20);
    E.tembus.push(E.cyl(g, 0.052, 0.115, E.std({ color: '#a86a34', roughness: 0.1, transparent: true, opacity: 0.5, emissive: '#3a1e08', emissiveIntensity: 0.4 }), 0, 0.07, 0, 20));
    E.cyl(g, 0.046, 0.012, E.std({ color: '#241106', roughness: 0.08 }), 0, 0.126, 0, 20);
    const u = E.halo(null, '#ffe8d0', 0.3, x, 1.12, z, 0.13, 0.6); u.scale.set(0.2, 0.42, 1);
  };
  gelasKopi(-1.12, -0.38); gelasKopi(-0.48, -0.34); gelasKopi(0.92, -0.38);
  const piring = E.grup(null, -0.85, 0.875, -0.72);
  E.cyl(piring, 0.17, 0.022, E.cat('#e2d8c8', 0.35), 0, 0.012, 0, 24);
  for (let i = 0; i < 8; i++) {
    const b = E.bola(piring, 0.045, E.cat(pilihW(['#c8863a', '#b8742e', '#d89a4a'], i), 0.6),
      ((i * 37) % 10 - 5) / 28, 0.045 + ((i * 23) % 4) / 110, ((i * 53) % 10 - 5) / 28);
    b.scale.y = 0.72;
  }
  const ketel = E.grup(null, 1.25, 0.875, -0.78);
  E.cyl(ketel, 0.11, 0.2, E.std({ color: '#9aa0a8', roughness: 0.3, metalness: 0.8 }), 0, 0.1, 0, 20);
  E.cyl(ketel, 0.07, 0.035, E.std({ color: '#7a8088', roughness: 0.3, metalness: 0.8 }), 0, 0.215, 0, 16);
  const corong = E.cyl(ketel, 0.022, 0.16, E.std({ color: '#9aa0a8', roughness: 0.3, metalness: 0.8 }), 0.13, 0.13, 0, 10);
  corong.rotation.z = -0.8;
  // bohlam gantung hangat + lampu interior
  const bohlamW = [];
  for (const [x, y, z] of [[-1.18, 2.32, -1.5], [0.1, 2.45, -1.1], [1.3, 2.34, -1.6]]) {
    const g = E.grup(null, x, y, z);
    E.cyl(g, 0.005, 0.5, E.cat('#1c1610', 0.9), 0, 0.28, 0, 6);
    E.cyl(g, 0.028, 0.05, E.cat('#3a2c1c', 0.6), 0, 0.045, 0, 10);
    E.bola(g, 0.05, E.neon('#ffc478', 1.2, 0.5), 0, -0.03, 0);
    E.halo(g, '#ffab50', 0.55, 0, -0.03, 0.04, 0.3, 0.85);
    bohlamW.push(g);
  }
  E.lampu(null, '#ffab50', 4.8, 0, 2.1, -0.9, 6.5);
  E.lampu(null, '#ffc070', 2.4, -1.2, 1.9, -0.2, 5);

  // ---------- props helm kuning menangis ----------
  const helm = E.grup(null, 0, 0, 0);
  const cangkang = E.add(helm, new THREE.SphereGeometry(0.21, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    E.std({ color: '#f2c230', roughness: 0.25, metalness: 0.15 }), 0, 0, 0);
  cangkang.scale.set(1, 0.92, 1.12);
  E.cyl(helm, 0.205, 0.035, E.cat('#2a2a30', 0.6), 0, -0.055, 0, 24).scale.z = 1.12;
  const kaca = E.add(helm, new THREE.SphereGeometry(0.2, 20, 12, -0.7, 1.4, Math.PI * 0.3, Math.PI * 0.3),
    E.std({ color: '#9ad8e8', roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.55 }), 0, 0.01, 0.02);
  kaca.scale.set(1, 0.92, 1.12); E.tembus.push(kaca);
  const label = E.add(helm, new THREE.PlaneGeometry(0.16, 0.07),
    E.std({ map: E.kanvas(256, 112, (g) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 256, 112); g.fillStyle = '#3a2c1c'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('SARI', 128, 46); g.font = 'bold 30px sans-serif'; g.fillText('Gg. Kenanga No.7', 128, 88); }), roughness: 0.9 }), 0, -0.02, -0.2, false);
  label.rotation.y = Math.PI;
  const tetes = [];
  for (let i = 0; i < 7; i++) { const d = E.bola(helm, 0.02, E.std({ color: '#bfe4f4', roughness: 0.05, transparent: true, opacity: 0.85 }), 0, 0, 0); d.scale.y = 1.7; E.tembus.push(d); tetes.push(d); }
  const genangan = E.add(null, new THREE.CircleGeometry(0.3, 24),
    E.std({ color: '#7ab8d4', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.6 }), 0, 0.015, 0, false);
  genangan.rotation.x = -Math.PI / 2; E.tembus.push(genangan);

  // ---------- set jembatan (x=26) ----------
  const JB = 26;
  const beton = E.cat('#5a5e6a', 0.85), besi = E.cat('#2c3038', 0.5, 0.5);
  E.box(null, 3.2, 0.18, 16, beton, JB, 0.55, -4, 0.02);
  for (let i = 0; i < 13; i++) E.box(null, 3.16, 0.02, 0.09, E.cat(i % 2 ? '#4a4e58' : '#62666e', 0.9), JB, 0.65, 1.6 - i * 1.05, 0.005);
  for (const sx of [-1.05, 1.05]) E.box(null, 0.1, 0.025, 15.6, E.cat('#8a7a4a', 0.8), JB + sx, 0.655, -4, 0.005);
  for (const sx of [-1.5, 1.5]) {
    E.box(null, 0.07, 0.07, 16, besi, JB + sx, 1.55, -4, 0.01);
    E.box(null, 0.05, 0.05, 16, besi, JB + sx, 1.1, -4, 0.01);
    for (let i = 0; i < 9; i++) E.cyl(null, 0.035, 0.95, besi, JB + sx, 1.1, -11.5 + i * 1.9, 8);
  }
  for (const z of [-9, -1]) E.box(null, 2.6, 1.1, 0.7, beton, JB, -0.05, z, 0.03);
  const sungai = E.add(null, new THREE.PlaneGeometry(30, 16),
    E.std({ color: '#14404e', roughness: 0.08, metalness: 0.45 }), JB, -0.55, -4, false);
  sungai.rotation.x = -Math.PI / 2;
  for (const sx of [-1.5, 1.5]) { E.cyl(null, 0.05, 2.6, besi, JB + sx, 1.9, 2.5, 8); E.bola(null, 0.1, E.neon('#ffd090', 2.6, 0.6), JB + sx, 3.25, 2.5); E.halo(null, '#ffb860', 1.6, JB + sx, 3.25, 2.7, 0.5); }
  const latarJ = E.kanvas(512, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#1c3c56'); gr.addColorStop(0.65, '#142c3e'); gr.addColorStop(1, '#0c2028'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256); g.fillStyle = '#e8ecd8'; g.beginPath(); g.arc(420, 44, 17, 0, 7); g.fill(); g.fillStyle = '#1c3c56'; g.beginPath(); g.arc(411, 38, 14, 0, 7); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(230,238,240,.75)'; g.fillRect((i * 67) % 512, (i * 31) % 90, 2, 2); } g.fillStyle = '#0e2a22'; for (let i = 0; i < 26; i++) { const x = i * 21 + (i % 3) * 5; g.beginPath(); g.arc(x, 198 - (i % 4) * 18, 36, 0, 7); g.fill(); g.fillRect(x - 3, 196, 6, 60); } for (let i = 0; i < 7; i++) { const x = 30 + i * 72; g.fillStyle = '#10222c'; g.fillRect(x, 168, 44, 62); g.beginPath(); g.moveTo(x - 5, 168); g.lineTo(x + 22, 146); g.lineTo(x + 49, 168); g.fill(); g.fillStyle = '#f0c068'; g.fillRect(x + 8, 184, 9, 11); g.fillRect(x + 27, 196, 9, 11); } });
  E.add(null, new THREE.PlaneGeometry(26, 10), E.std({ map: latarJ, roughness: 1, emissive: '#ffffff', emissiveMap: latarJ, emissiveIntensity: 0.45 }), JB, 3.4, -10.5, false);
  for (let i = 0; i < 8; i++) { const pantul = E.box(null, 0.5 + (i % 3) * 0.3, 0.012, 0.07, E.std({ color: '#e8a858', roughness: 0.2, transparent: true, opacity: 0.5, emissive: '#c87828', emissiveIntensity: 0.7 }), JB - 2.6 + (i % 4) * 1.7, -0.53, -1.5 - i * 0.85, 0); E.tembus.push(pantul); }
  E.lampu(null, '#ffb060', 14, JB, 3.1, 2.8, 10);
  E.kontak(null, JB, 0.66, -1, 3.4, 5);

  // ---------- set rumah kosong nomor 7 (x=-26) ----------
  const RM = -26;
  const dinding = E.cat('#4a4238', 0.95), genteng = E.cat('#5e2e28', 0.8);
  E.box(null, 4.6, 3.0, 0.3, dinding, RM, 1.5, -6, 0.02);
  const atapR = E.box(null, 5.2, 0.14, 2.4, genteng, RM, 3.45, -5.4, 0.02); atapR.rotation.x = 0.42;
  for (const [dx, dy] of [[-1.4, 1.9], [1.3, 1.9]]) {
    E.box(null, 0.85, 1.1, 0.06, E.cat('#6a5a44', 0.9), RM + dx, dy, -5.82, 0.01);
    E.box(null, 0.72, 0.97, 0.05, E.std({ color: '#10141e', roughness: 0.1, metalness: 0.5 }), RM + dx, dy, -5.8, 0.01);
    E.box(null, 0.05, 0.97, 0.06, E.cat('#6a5a44', 0.9), RM + dx, dy, -5.78, 0);
    E.box(null, 0.72, 0.05, 0.06, E.cat('#6a5a44', 0.9), RM + dx, dy, -5.78, 0);
  }
  E.box(null, 0.95, 2.05, 0.08, E.kayu('#3e2c1e'), RM, 1.03, -5.82, 0.01);
  E.add(null, new THREE.PlaneGeometry(0.52, 0.52),
    E.std({ map: E.kanvas(128, 128, (g) => { g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#2c2418'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.fillText('7', 64, 96); }), roughness: 0.9 }), RM + 0.85, 1.7, -5.8, false);
  // pagar besi terkunci + gembok
  for (let i = 0; i < 17; i++) E.cyl(null, 0.022, 1.35, besi, RM - 2.4 + i * 0.3, 0.68, -2.6, 6);
  E.box(null, 5.0, 0.06, 0.05, besi, RM, 1.32, -2.6, 0.01);
  E.box(null, 5.0, 0.06, 0.05, besi, RM, 0.35, -2.6, 0.01);
  E.box(null, 0.16, 0.2, 0.07, E.std({ color: '#c8a838', roughness: 0.3, metalness: 0.8 }), RM + 0.45, 0.95, -2.52, 0.02);
  // rumput liar halaman
  const rumput = E.cat('#2c4a2a', 1);
  for (let i = 0; i < 46; i++) {
    const gx = RM - 2.4 + ((i * 37) % 48) / 10, gz = -2.9 - ((i * 53) % 26) / 10;
    const r = E.cyl(null, 0.03, 0.5 + ((i * 29) % 40) / 60, rumput, gx, 0.3, gz, 5);
    r.rotation.z = ((i * 17) % 10 - 5) / 22;
  }
  E.lampu(null, '#a8c4d8', 9, RM, 2.6, 1.5, 10);
  E.lampu(null, '#ffb060', 3.5, RM + 1.8, 1.6, -1.2, 6);
  E.kontak(null, RM, 0.02, -2.2, 5.4, 2.2);

  const teks = (g, t, x, y, u, warna) => { g.font = `bold ${u}px Judul, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = u * 0.2; g.strokeStyle = 'rgba(20,10,18,.92)'; g.strokeText(t, x, y); g.fillStyle = warna; g.fillText(t, x, y); };
  const subtitle = (g, s) => { const c = CAPTION.find(([a, b]) => s >= a && s < b); if (!c) return; const t = c[2];
    let u = 66; g.font = `bold ${u}px Judul`; u = Math.min(u, u * 940 / g.measureText(t.replaceAll('*', '')).width); g.font = `bold ${u}px Judul`;
    const bg = t.split('*'); let sorot = false; let x = 540 - g.measureText(bg.join('')).width / 2; const y = 1660;
    bg.forEach((b, k) => { if (k) sorot = !sorot; teks(g, b, x, y, u, sorot ? '#ffb020' : '#ffffff'); g.font = `bold ${u}px Judul`; x += g.measureText(b).width; }); };
  const campur = (a, b, k) => a.map((p, i) => p.map((v, j) => v + (b[i][j] - v) * k));
  const TURUN = [[122, 455], [118, 535]], TUNJUK = [[160, 430], [232, 380]], ANGKAT = [[185, 380], [215, 250]], PEGANG = [[150, 420], [190, 470]];
  // GERAK HIDUP (verdict bos 31 Des malam: animasi diem beda referensi).
  // Audit: near-still 97,5% vs hikarsa 5,6%. Idle lama condong 3px/napas
  // 3px di kartu 512 tak terbaca di HP; kamera diam per klip 17 dtk.
  // Sekarang: condong/kepala/napas besar terbaca, kejut reaksi di kata
  // bukti, tatapan berpindah antar subjek, kamera push-in terus.
  const KEJUT = [0.66, 3.62, 5.92, 11.04, 14.92, 23.64, 26.96, 32.44, 38.82, 41.76, 43.9, 45.4, 50.0, 57.66, 61.32, 71.4];
  const kejut = (s) => { let v = 0; for (const tp of KEJUT) { const d = s - tp; if (d >= 0 && d < 0.6) v = Math.max(v, Math.exp(-d * 6.5) * Math.cos(d * 20)); } return v; };
  const idle = (s, f) => { const napas = 0.5 + 0.5 * Math.sin(s * 1.9 + f), kj = kejut(s);
    return { napas, kedip: (s + f * 1.7) % 3.9 < 0.2 ? Math.sin(((s + f * 1.7) % 3.9) / 0.2 * Math.PI) * 0.95 : 0,
      condong: Math.sin(s * 0.83 + f) * 10 + Math.sin(s * 1.71 + f * 2) * 3.5 - kj * 7,
      kepalaGeser: [Math.sin(s * 1.15 + f * 1.4) * 9 + kj * 3, napas * 6.5 - kj * 5] }; };
  // tatapan hidup: sasaran berganti tiap frasa (helm<->lawan bicara<->bahaya),
  // perpindahan 0,35 dtk ease, bukan diam menatap kamera
  const tatap = (s, f, sasaran) => { const per = 2.3, i = Math.floor((s + f) / per), k = Math.min(1, Math.max(0, ((s + f) % per) / 0.35));
    const e = k * k * (3 - 2 * k), a = sasaran[i % sasaran.length], b = sasaran[(i + 1) % sasaran.length];
    return [a[0] + (b[0] - a[0]) * e + Math.sin(s * 2.3 + f) * 1.5, a[1] + (b[1] - a[1]) * e]; };
  const tertutup = [0, 0.5];
  const lipsync = (s, a, b) => s >= a && s < b
    ? [0.25 + 0.65 * Math.abs(Math.sin(s * 7.3)), 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(s * 3.1))] : tertutup;

  return (s) => {
    const diJembatan = s >= T.n04 && s < T.n04 + 12;
    const diRumah = s >= T.n04 + 12 && s < T.n06;
    const cx = diJembatan ? JB : diRumah ? RM : 0;
    // Aturan bos: narasi = medium utuh (kamera mundur, tokoh tidak
    // tertutup meja/pelanggan, interior terbaca); dialog = close-up
    // ke karakter yang ngomong (lipsync terbaca).
    const dialogLaras = s >= T.f01 && s < T.n02;
    const dialogUcupWarkop = (s >= T.m01 && s < T.n03) || (s >= T.m02 && s < T.n04) || (s >= T.m04 && s < T.n07);
    const dialogUcupRumah = s >= T.m03 && s < T.n05;
    const dialogKunti = s >= T.f02 && s < T.n06;
    const dekat = dialogLaras || dialogUcupWarkop || dialogUcupRumah || dialogKunti;
    const kamera = dialogLaras ? { pos: [-0.52, 1.5, 2.35], lihat: [-0.52, 1.18, 0.3], fov: 36 }
      : dialogUcupWarkop ? { pos: [0.2, 1.5, 2.35], lihat: [0.2, 1.18, 0.3], fov: 36 }
      : dialogUcupRumah ? { pos: [RM + 1.0, 1.4, 0.95], lihat: [RM + 1.0, 1.02, -1.25], fov: 36 }
      : dialogKunti ? { pos: [RM + 0.1, 1.35, -0.55], lihat: [RM + 0.1, 1.05, -3.3], fov: 34 }
      : diJembatan ? { pos: [cx, 1.95, 7.3], lihat: [cx, 0.98, -0.9], fov: 40 }
      : diRumah ? { pos: [cx, 1.8, 5.9], lihat: [cx, 0.92, -1.1], fov: 40 }
      : { pos: [0, 1.88, 6.5], lihat: [0, 0.98, -0.7], fov: 40 };
    // kamera tidak pernah diam: push-in nyata sepanjang shot (subjek
    // membesar antar frasa seperti referensi) + sway napas halus.
    const BATAS = [0, T.f01, T.n02, T.m01, T.n03, T.m02, T.n04, T.m03, T.n05, T.f02, T.n06, T.m04, T.n07, T.akhir];
    let sa = 0, sb = T.akhir; for (let i = 0; i < BATAS.length - 1; i++) if (s >= BATAS[i] && s < BATAS[i + 1]) { sa = BATAS[i]; sb = BATAS[i + 1]; }
    // kamera berpindah subjek per frasa (aturan subject framing bos):
    // pan 0,5 dtk ke tokoh/objek yang disebut narasi, lalu push-in.
    // Tanpa ini satu klip narasi 17 dtk = satu foto diam.
    const CAM = [
      [0, [0, 1.88, 6.5], [0, 0.98, -0.7]], [2.28, [0.35, 1.7, 4.6], [0.1, 1.05, -0.2]],
      [3.62, [-0.45, 1.62, 4.2], [-0.3, 1.02, -0.25]], [6.66, [0.3, 1.66, 4.0], [0.05, 1.0, -0.2]],
      [10.38, [-0.7, 1.66, 4.3], [-0.55, 1.0, -0.3]], [13.2, [-0.25, 1.5, 3.1], [-0.35, 0.95, -0.3]],
      [16.02, [0.75, 1.78, 4.4], [0.55, 1.15, -0.8]], [18.28, [0.45, 1.6, 3.4], [0.4, 1.1, -0.7]],
      [21.76, [0.55, 1.55, 2.9], [0.5, 1.18, -0.75]], [26.06, [0.3, 1.66, 3.6], [0.2, 1.1, 0.1]],
      [34.96, [JB, 1.95, 7.3], [JB, 0.98, -0.9]], [38.82, [JB - 0.2, 1.8, 5.2], [JB, 1.15, -0.6]],
      [41.76, [JB + 0.7, 1.9, 4.6], [JB + 0.75, 1.25, -2.6]], [43.9, [JB + 0.55, 1.75, 5.0], [JB + 0.4, 1.05, -0.3]],
      [45.9, [JB - 0.7, 1.8, 5.2], [JB - 0.6, 1.05, -0.4]], [46.82, [RM, 1.8, 5.9], [RM, 0.92, -1.1]],
      [49.64, [RM + 0.3, 1.55, 4.4], [RM + 0.25, 0.85, -1.9]], [52.92, [RM + 0.75, 1.45, 3.6], [RM + 0.55, 0.7, -1.7]],
      [57.66, [RM + 0.15, 1.6, 3.8], [RM + 0.1, 0.95, -2.8]], [64.94, [0, 1.88, 6.5], [0, 0.98, -0.7]],
      [69.36, [-0.3, 1.72, 4.8], [-0.15, 1.02, -0.3]], [71.62, [0.3, 1.66, 4.0], [0.15, 1.05, -0.1]],
      [77.35, [0.45, 1.78, 5.0], [0.35, 1.05, -0.4]],
    ];
    if (!dekat) {
      let i = 0; while (i < CAM.length - 1 && s >= CAM[i + 1][0]) i++;
      const a = CAM[i], b = CAM[Math.min(i + 1, CAM.length - 1)];
      const kp = Math.min(1, Math.max(0, (s - (b[0] - 0.55)) / 0.55)), ep = kp * kp * (3 - 2 * kp);
      kamera.pos = a[1].map((v, j) => v + (b[1][j] - v) * ep);
      kamera.lihat = a[2].map((v, j) => v + (b[2][j] - v) * ep);
      sa = a[0]; sb = b[0];
    }
    const kk = Math.min(1, Math.max(0, (s - sa) / Math.max(0.5, sb - sa)));
    const dorong = (dekat ? 0.13 : 0.16) * (kk * kk * (3 - 2 * kk) * 0.6 + kk * 0.4);
    kamera.pos = kamera.pos.map((v, i) => v + (kamera.lihat[i] - v) * dorong);
    kamera.pos[0] += Math.sin(s * 0.9) * 0.035; kamera.pos[1] += Math.sin(s * 1.27 + 1) * 0.022;
    kamera.lihat = [...kamera.lihat]; kamera.lihat[0] += Math.sin(s * 0.62) * 0.03;
    const cuaca = 'warkopHororTerang';
    return { cuaca, kamera, fokus: dekat ? 2.6 : 5.0, lukis: (g) => subtitle(g, s),
      gerak: (c) => {
        bohlamW.forEach((g, i) => { g.rotation.z = Math.sin(s * 1.4 + i * 2.1) * 0.07 + kejut(s) * 0.02; g.rotation.x = Math.cos(s * 1.1 + i) * 0.04; });
        const warkop = !diJembatan && !diRumah;
        galih.grup.visible = true; laras.grup.visible = true; ucup.grup.visible = true;
        rian.grup.visible = warkop; kunti.grup.visible = diJembatan || diRumah;
        // STATE HELM EKSKLUSIF (verdict bos): satu state pada satu waktu.
        // meja warkop (lepas) -> diusap -> digeser Rian -> diangkat Galih
        // dibalik -> DITARUH lagi di meja (lepas) -> dibawa Ucup jembatan
        // -> diangkat -> dibawa ke rumah -> DITARUH di tanah depan pagar
        // (turun terlihat, tangan lepas, Ucup mundur) -> diambil kunti.
        const lerp = (a, b, k) => a + (b - a) * k;
        let hx = -0.12, hy = 1.02, hz = -0.28, putar = 0.4, miringX = 0, menangis = s < T.n05;
        if (warkop && s < T.n04) {
          const geser = M(T.n03 + 1.2, T.n03 + 2.6, s) * (1 - M(T.n03 + 6.5, T.n03 + 8, s));
          hx = lerp(-0.12, -0.78, geser);
          const angkatG = M(T.n03 + 10.5, T.n03 + 12, s) * (1 - M(T.m02 - 1.6, T.m02 - 0.3, s));
          hx = lerp(hx, 0.55, angkatG); hy = lerp(1.02, 1.36, angkatG); hz = lerp(-0.28, -0.75, angkatG);
          miringX = angkatG * 0.85; putar = lerp(0.4, Math.PI, angkatG);
          const usap = M(T.n02 + 0.2, T.n02 + 0.7, s) * (1 - M(T.m01 + 0.4, T.m01 + 1.0, s));
          miringX += Math.sin(s * 6) * 0.07 * usap;
        }
        if (diJembatan) {
          const angkatK2 = M(T.n04 + 2, T.n04 + 3.2, s);
          hx = JB + 0.1; hy = lerp(1.18, 1.8, angkatK2); hz = -0.42;
        }
        if (diRumah) {
          const letak = M(T.n04 + 14.5, T.n04 + 17.5, s);
          hx = lerp(RM + 0.55, RM + 0.18, letak); hy = lerp(0.9, 0.15, letak); hz = lerp(-1.45, -2.15, letak);
          if (s >= T.n05) {
            const ambil = M(T.n05 + 1, T.n05 + 2.2, s);
            hx = lerp(RM + 0.18, RM + 0.1, ambil); hy = lerp(0.15, 0.85, ambil); hz = lerp(-2.15, -3.0, ambil); menangis = false;
          }
        }
        if (s >= T.n06) { menangis = false; }
        helm.position.set(hx, hy + (menangis ? Math.abs(Math.sin(s * 7.3)) * 0.006 : 0), hz); helm.rotation.y = putar; helm.rotation.x = miringX; helm.rotation.z = menangis ? Math.sin(s * 9.1) * 0.02 : 0; helm.scale.setScalar(warkop ? 1.32 : 1.6);
        helm.visible = !(s >= T.n06);
        genangan.position.set(hx, (diJembatan ? 0.66 : diRumah ? 0.015 : 0.885), hz + 0.15);
        genangan.scale.setScalar(1 + Math.sin(s * 3.4) * 0.12); genangan.visible = menangis && ((warkop && s < T.n03 + 10) || (diRumah && s >= T.n04 + 17.5));
        tetes.forEach((d, i) => {
          const f = ((s * 1.5 + i / 7) % 1);
          d.visible = menangis;
          d.position.set(Math.sin(i * 2.4) * 0.16, -0.08 - f * 0.34, Math.cos(i * 2.4) * 0.17);
          d.material.opacity = 0.85 * (1 - f * 0.5);
        });

        if (warkop && s < T.n04) {
          // hook: Ucup ngakak, Laras menunjuk helm, Galih belakang, Rian samping
          const tunjukK = M(T.n01 + 1.2, T.n01 + 1.7, s);
          ucup.set({ pos: [0.2, 0, 0.34], s, wajah: s < 14.92 ? 'ngakak' : s < 23.64 ? 'kaget' : 'panik', kanan: 'tunjuk', lihat: tatap(s, 0.4, [[-12, 8], [10, 2], [-14, 10], [0, -6]]),
            gerak: { ...idle(s, 6.5), duduk: 1, lenganKanan: campur(TURUN, [[150 + Math.sin(s * 7.5) * 16, 430], [196 + Math.sin(s * 7.5) * 34, 452 + Math.cos(s * 7.5) * 10]], M(T.n02 + 0.2, T.n02 + 0.7, s) * (1 - M(T.m01 + 0.4, T.m01 + 1.0, s))), mulut: lipsync(s, T.m01, T.n03) } });
          if (s >= T.m02) ucup.set({ pos: [0.2, 0, 0.34], s, wajah: 'panik', lihat: [-6, 6],
            gerak: { ...idle(s, 6.5), duduk: 1, mulut: lipsync(s, T.m02, T.n04) } });
          laras.set({ pos: [-0.52, 0, 0.34], s, wajah: s < T.n03 ? 'panik' : s < 14.92 ? 'curiga' : 'panik', kanan: 'tunjuk', lihat: tatap(s, 1.1, [[14, 6], [16, 10], [4, 0], [14, 8]]),
            gerak: { ...idle(s, 1.3), duduk: 1, lenganKanan: campur(TURUN, [[160, 430], [232 + Math.sin(s * 5.2) * 13, 380 + Math.cos(s * 5.2) * 9]], tunjukK * (1 - M(T.n03, T.n03 + 1, s))), mulut: lipsync(s, T.f01, T.n02) } });
          rian.set({ pos: [-0.94, 0, 0.34], s, wajah: s < 13.2 ? 'datar' : s < 21.76 ? 'curiga' : 'waspada', kanan: 'tunjuk', lihat: tatap(s, 2.2, [[16, 6], [18, 10], [8, 2], [16, 8]]),
            gerak: { ...idle(s, 2.6), duduk: 1, lenganKanan: campur(TURUN, [[150, 430], [205 + Math.sin(s * 3.1) * 22, 455]], M(T.n03 + 0.8, T.n03 + 1.6, s) * (1 - M(T.n03 + 8.2, T.n03 + 9.2, s))), mulut: tertutup } });
          galih.set({ pos: [0.98, 0, -1.28], s, wajah: s < 14.92 ? 'bingung' : s < 23.64 ? 'waspada' : 'panik', kanan: 'pegang', lihat: tatap(s, 3.3, [[-10, 8], [-14, 4], [-6, 10], [0, 0]]),
            gerak: { ...idle(s, 0), lenganKanan: campur(TURUN, [[160, 420], [215, 430]], M(T.n03 + 10.2, T.n03 + 11.2, s) * (1 - M(T.m02 - 1.2, T.m02 - 0.2, s))), mulut: tertutup } });
        } else if (diJembatan) {
          const angkatK = M(T.n04 + 2, T.n04 + 3.2, s);
          ucup.set({ pos: [JB - 0.35, 0.64, -0.6], s, wajah: s < 41.76 ? 'panik' : 'ngeri', kanan: 'tunjuk', lihat: tatap(s, 0.4, [[10, -6], [14, -10], [4, 6], [12, -8]]),
            gerak: { ...idle(s, 6.5), lenganKanan: campur(PEGANG, ANGKAT, angkatK), mulut: tertutup } });
          galih.set({ pos: [JB - 1.05, 0.64, -0.2], s, wajah: s < 41.76 ? 'waspada' : 'panik', kanan: 'turun', lihat: tatap(s, 3.3, [[12, -4], [14, -8], [6, 4], [12, -6]]),
            gerak: { ...idle(s, 0), mulut: tertutup } });
          laras.set({ pos: [JB + 0.95, 0.64, -0.1], s, wajah: s < 43.9 ? 'panik' : 'ngeri', kiri: 'pegang', lihat: tatap(s, 1.1, [[-12, -4], [-14, -8], [-4, 6], [-12, -6]]),
            gerak: { ...idle(s, 1.3), mulut: tertutup } });
          kunti.set({ pos: [JB + 0.8 + Math.sin(s * 0.8) * 0.08, 1.0 + Math.sin(s * 1.6) * 0.07, -3.3], s, wajah: 'menatap', kanan: 'tunjuk', miring: 0.14 + Math.sin(s * 1.3) * 0.09, lihat: tatap(s, 4.4, [[-8, 4], [-12, 8], [0, 10], [-8, 6]]),
            gerak: { melayang: 1, goyang: s, lenganKanan: campur(TURUN, [[160, 430], [232 + Math.sin(s * 2.6) * 16, 380]], M(T.n04 + 7, T.n04 + 8, s)), mulut: tertutup } });
        } else if (diRumah) {
          const letakK = M(T.n04 + 14.5, T.n04 + 17.5, s);
          const lepasK = M(T.n04 + 17.8, T.n04 + 18.8, s);
          ucup.set({ pos: [RM + 0.88 + lepasK * 0.12, -0.2 * (M(T.n04 + 14, T.n04 + 15.5, s) * (1 - M(T.n04 + 18.2, T.n04 + 19.4, s))), -1.45 + lepasK * 0.2], s, wajah: s < T.n05 ? 'panik' : 'lega', kanan: 'pegang', lihat: [-8, 8],
            gerak: { ...idle(s, 6.5), jongkok: M(T.n04 + 14, T.n04 + 15.5, s) * (1 - M(T.n04 + 18.2, T.n04 + 19.4, s)), lenganKanan: campur(campur(PEGANG, [[170, 480], [150, 560]], letakK), TURUN, lepasK), mulut: lipsync(s, T.m03, T.n05) } });
          galih.set({ pos: [RM - 0.85, 0, -1.35], s, wajah: s < T.n05 ? 'panik' : 'lega', lihat: tatap(s, 3.3, [[12, 4], [14, 8], [6, 0], [12, 6]]),
            gerak: { ...idle(s, 0), mulut: tertutup } });
          laras.set({ pos: [RM - 1.45, 0, -1.1], s, wajah: s < T.n05 ? 'panik' : 'lega', kiri: 'pegang', lihat: tatap(s, 1.1, [[14, 4], [16, 8], [8, 0], [14, 6]]),
            gerak: { ...idle(s, 1.3), mulut: tertutup } });
          kunti.set({ pos: [RM + 0.1 + Math.sin(s * 0.7) * 0.06, (s < T.n05 ? 0.5 : 0.35) + Math.sin(s * 1.5) * 0.06, -3.35], s, wajah: s < T.n05 ? 'menatap' : 'senyumSeram', miring: 0.12 + Math.sin(s * 1.2) * 0.08, lihat: tatap(s, 4.4, [[0, 6], [-6, 10], [6, 8], [0, 6]]),
            gerak: { melayang: 1, goyang: s * 0.7, lenganKanan: campur(TURUN, PEGANG, M(T.n05 + 1, T.n05 + 2.2, s)), mulut: lipsync(s, T.f02, T.n06) } });
        } else {
          // kembali warkop: bangku kering, Ucup seruput kopi humor penutup
          ucup.set({ pos: [0.2, 0, 0.34], s, wajah: s < T.m04 ? 'lega' : 'sokYakin', kanan: 'seruput', lihat: tatap(s, 0.4, [[-8, 4], [0, -4], [-10, 6], [6, 0]]),
            gerak: { ...idle(s, 6.5), duduk: 1, mulut: lipsync(s, T.m04, T.n07) } });
          laras.set({ pos: [-0.52, 0, 0.34], s, wajah: 'lega', kanan: 'pegang', lihat: tatap(s, 1.1, [[12, 4], [4, 8], [14, 6], [0, 0]]),
            gerak: { ...idle(s, 1.3), duduk: 1, mulut: tertutup } });
          rian.set({ pos: [-0.94, 0, 0.34], s, wajah: s < T.m04 ? 'datar' : 'tawa', lihat: tatap(s, 2.2, [[14, 4], [6, 8], [16, 6], [0, 0]]),
            gerak: { ...idle(s, 2.6), duduk: 1, mulut: tertutup } });
          galih.set({ pos: [0.98, 0, -1.28], s, wajah: s < T.n07 ? 'senyum' : 'sokYakin', kanan: 'pegang', lihat: tatap(s, 3.3, [[-10, 4], [-4, 8], [0, 0], [-12, 6]]),
            gerak: { ...idle(s, 0), mulut: tertutup } });
        }
        // napas skala badan: bob + miring halus tiap tokoh beda fase,
        // kaki tetap di bangku/tanah (amplitudo kecil, bukan melompat)
        [[galih, 0], [laras, 1.3], [rian, 2.6], [ucup, 6.5]].forEach(([tokoh, f]) => {
          if (!tokoh.grup.visible) return;
          tokoh.grup.position.y += (0.5 + 0.5 * Math.sin(s * 1.9 + f)) * 0.026 + Math.max(0, kejut(s)) * 0.012;
          tokoh.grup.rotation.z = Math.sin(s * 0.83 + f) * 0.014;
        });
      } };
  };
}
