// Episode warkop hub: Helm Ucup Menangis (bos pilih 31 Des 2026).
// Cast terkunci Galih, Laras, Rian, Bang Ucup + kuntilanak seram.
// Tiga suara: narasi Galih, dialog cowok (Ucup), dialog cewek (Laras/kunti).
// Timing mengikuti VO bos terukur (audio/helm-ucup-timing.json).
export const durasi = 9.84; // PROOF SUTRADARA 9,84 dtk: hook+menunjuk, usap, tukar
// batas klip (detik) hasil rakit VO; diperbarui dari timing terukur
const T = { n01: 0, f01: 5.5, n02: 6.66, m01: 8.64, n03: 10.38, m02: 27.38, n04: 34.96, m03: 54.28, n05: 56.96, f02: 63.26, n06: 64.94, m04: 73.64, n07: 77.35, akhir: 81.35 };
const CAPTION = [
  [0, 1.62, 'Helm Ucup *menangis*'], [1.62, 3.18, 'Ucupnya malah ngakak'],
  [3.18, 5.5, 'Laras menunjuk tetesannya'], [5.5, 6.66, '"Itu suara *nangis*!"'],
  [6.66, 8.64, 'Ucup mengusap helmnya'], [8.64, 10.38, '"Helmku lagi latihan drama"'],
  [10.38, 12.74, 'Rian menukar helmnya'], [12.74, 13.84, 'Helm Rian kering'],
  [13.84, 16.02, 'Helm Ucup tetap *menetes*'], [16.02, 17.48, 'Aku membalik helm itu'],
  [17.48, 18.28, 'menempelkan telinga'], [18.28, 21.76, 'Tangisnya mengikuti helmnya'],
  [21.76, 23.64, 'Di lapisan dalamnya'], [23.64, 25.2, 'Sari, Gang Kenanga nomor tujuh'],
  [25.2, 27.38, 'Wajah Ucup langsung pucat'], [27.38, 30.74, '"Kemarin dia penumpangku"'],
  [30.74, 34.96, '"Di jembatan dia hilang"'], [34.96, 37.54, 'Kami membawa helm itu'],
  [37.54, 39.82, 'Tangisnya makin keras'], [39.82, 41.76, 'Di ujung jembatan'],
  [41.76, 43.9, '*Kuntilanak* menunjuk gang gelap'], [43.9, 45.4, 'Laras mencengkeram lengan Rian'],
  [45.4, 46.82, 'Ucup bersembunyi di belakangku'], [46.82, 49.64, 'mengikuti arah jarinya'],
  [49.64, 52.92, 'rumah kosong nomor tujuh'], [52.92, T.m03, 'Ucup meletakkan helmnya'],
  [T.m03, T.n05, '"Saya antar sampai rumah"'], [T.n05, T.f02, 'Kuntilanak mengambil helmnya'],
  [T.f02, T.n06, '"Terima kasih"'], [T.n06, T.m04, 'menunggu helmnya diantar pulang'],
  [T.m04, T.n07, '"Alamatnya saya tanya dulu"'], [T.n07, T.akhir, 'Kamu antar atau tinggal?'],
];
export function bangun(E) {
  const M = E.mulus, THREE = E.THREE;
  E.lantai(); // wajib mesin; lantai papan interior di atasnya
  const galih = E.karakter({ rambut: 'pendek', warnaRambut: '#171210', ikatKepala: true, kancing: true, baju: '#f7f3ea', kulit: '#b97a4e', celana: '#27377a', sepatu: '#2b2730', tinggi: 2.0, tepi: '#ffc478' });
  const rian = E.karakter({ rambut: 'keriting', warnaRambut: '#241a16', baju: '#3a6a8a', kulit: '#a86a42', celana: '#3a3a42', sepatu: '#22202a', tinggi: 1.85, tepi: '#ffc478' });
  const laras = E.karakter({ rambut: 'kuncir', warnaRambut: '#2a1c16', baju: '#e8a83c', hoodie: '#d1942e', tasSelempang: true, kulit: '#c98a5a', celana: '#40587e', sepatu: '#e8e2d4', tinggi: 1.78, gelas: true, tepi: '#ffc478' });
  const ucup = E.karakter({ rambut: 'jambul', warnaRambut: '#241a16', gigiRenggang: true, baju: '#2a7a4a', jaket: '#1f5c38', dalaman: '#f06828', celana: '#7a6a48', celanaPendek: true, sandal: true, kulit: '#bd7f50', tinggi: 1.8, tepi: '#ffc478' });
  const kunti = E.karakter({ hantu: 'kuntilanak', tinggi: 2.25, tepi: '#4a7a86' });


  // ---------- interior warkop (revisi verdict bos: kumpul di DALAM) ----------
  // Denah: dinding belakang+rak z=-2.65, Galih penjaga di belakang meja
  // counter z=-1.45, meja panjang z=-0.58 (atas y=0.875), bangku pelanggan
  // z=0.30, pelanggan duduk z=0.34 menghadap meja/Galih. Atap seng di atas
  // semuanya, bohlam gantung hangat. Bahasa set episode ketukan (referensi 9).
  const papanWarna = ['#46332e', '#4c3830', '#3e2e2c', '#503a30', '#44322c']; // dinding dingin gelap: tokoh hangat terpisah dari latar (Gemini)
  const kayuMatte = (c) => E.std({ color: c, roughness: 1 });
  const kayuTua = E.std({ color: '#453022', roughness: 1 });
  const kayuMeja = E.std({ color: '#74522f', roughness: 1 });
  const kayuMeja2 = E.std({ color: '#66482a', roughness: 1 });
  const pilihW = (a, i) => a[i % a.length];
  // lantai papan kayu
  for (let i = 0; i < 11; i++)
    E.box(null, 6.4, 0.06, 0.32, kayuMatte(pilihW(['#7a5230', '#6e4828', '#825834'], i)), 0, -0.03, 0.72 - i * 0.34, 0.005);
  E.box(null, 4.55, 0.09, 0.14, kayuTua, 0, -0.015, 0.93, 0.01);
  // dinding belakang papan + balok
  const dindingW = E.grup(null, 0, 0, -2.65);
  for (let i = 0; i < 27; i++)
    E.box(dindingW, 0.2, 3.1, 0.07, kayuMatte(papanWarna[i % papanWarna.length]), -2.73 + i * 0.21, 1.55, 0, 0.006);
  E.box(dindingW, 3.6, 0.12, 0.1, kayuTua, 0, 2.62, 0.03, 0.01);
  E.box(dindingW, 3.6, 0.1, 0.1, kayuTua, 0, 0.55, 0.03, 0.01);
  // dinding samping kanan + kiri (kamera diagonal di dalam kelompok
  // tidak boleh melihat void di sisi terbuka)
  const sampingW = E.grup(null, 2.35, 0, -1.5); sampingW.rotation.y = -Math.PI / 2 + 0.12;
  for (let i = 0; i < 13; i++) E.box(sampingW, 0.2, 3.1, 0.07, kayuMatte(papanWarna[(i + 2) % papanWarna.length]), -1.26 + i * 0.21, 1.55, 0, 0.006);
  const sampingK = E.grup(null, -2.45, 0, -1.5); sampingK.rotation.y = Math.PI / 2 - 0.12;
  for (let i = 0; i < 13; i++) E.box(sampingK, 0.2, 3.1, 0.07, kayuMatte(papanWarna[(i + 4) % papanWarna.length]), -1.26 + i * 0.21, 1.55, 0, 0.006);
  // jendela kecil dinding kiri + kalender: latar dalam saat kamera dari kanan
  E.box(sampingK, 0.62, 0.8, 0.05, E.cat('#6a5a44', 0.9), 0.3, 1.85, 0.05, 0.01);
  E.box(sampingK, 0.5, 0.68, 0.05, E.std({ color: '#16283a', roughness: 0.15, metalness: 0.4 }), 0.3, 1.85, 0.07, 0.01);
  // rak dinding + toples/kaleng di belakang Galih
  for (const y of [1.55, 1.95]) {
    E.box(null, 2.6, 0.045, 0.3, kayuMeja, 0.1, y, -2.48, 0.008);
    for (let i = 0; i < 5; i++) {
      const c = pilihW(['#6a3418', '#a8843c', '#44543a', '#6a2a20', '#8a6a34', '#36444e'], i + (y > 1.7 ? 3 : 0));
      const h = 0.2 + ((i * 37) % 10) / 130, x = -0.85 + i * 0.48;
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
  for (const [x, z] of [[-1.85, -2.5], [1.85, -2.5], [-2.3, 0.55], [2.3, 0.55]]) // tiang depan keluar frame: tidak membelah Galih (Gemini 00:14)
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
  E.box(null, 2.5, 0.06, 0.72, kayuMeja2, 0, 0.34, 0.34, 0.008);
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
  E.lampu(null, '#7ab8d8', 3.2, -2.3, 2.0, 0.6, 7); // rim dingin jendela: separasi dingin vs hangat
  E.lampu(null, '#ffb060', 2.0, 0.4, 1.7, 1.6, 5); // rim hangat dari arah kamera

  // ---------- props helm kuning menangis ----------
  const helm = E.grup(null, 0, 0, 0);
  const cangkang = E.add(helm, new THREE.SphereGeometry(0.21, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    E.std({ color: '#f2c230', roughness: 0.85, metalness: 0 }), 0, 0, 0); // matte cel, bukan glossy (Gemini)
  cangkang.scale.set(1, 0.92, 1.12);
  const garisHelm = E.add(helm, new THREE.SphereGeometry(0.217, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    new THREE.MeshBasicMaterial({ color: '#1a1208', side: THREE.BackSide }), 0, 0, 0, false);
  garisHelm.scale.set(1, 0.92, 1.12); // outline hitam menyatu gaya 2D
  const strap = E.box(helm, 0.05, 0.16, 0.012, E.cat('#2a2a30', 0.8), 0.14, -0.13, 0.1, 0.004); strap.rotation.z = 0.25;
  E.cyl(helm, 0.205, 0.035, E.cat('#2a2a30', 0.6), 0, -0.055, 0, 24).scale.z = 1.12;
  const kaca = E.add(helm, new THREE.SphereGeometry(0.2, 20, 12, -0.7, 1.4, Math.PI * 0.3, Math.PI * 0.3),
    E.std({ color: '#5a7a8a', roughness: 0.35, metalness: 0, transparent: true, opacity: 0.75 }), 0, 0.01, 0.02);
  kaca.scale.set(1, 0.92, 1.12); E.tembus.push(kaca);
  const label = E.add(helm, new THREE.PlaneGeometry(0.16, 0.07),
    E.std({ map: E.kanvas(256, 112, (g) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 256, 112); g.fillStyle = '#3a2c1c'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('SARI', 128, 46); g.font = 'bold 30px sans-serif'; g.fillText('Gg. Kenanga No.7', 128, 88); }), roughness: 0.9 }), 0, -0.02, -0.2, false);
  label.rotation.y = Math.PI;
  const tetes = [];
  for (let i = 0; i < 7; i++) { const d = E.bola(helm, 0.011, E.std({ color: '#8fcbe8', roughness: 0.05, transparent: true, opacity: 0.55 }), 0, 0, 0); d.scale.y = 1.7; E.tembus.push(d); tetes.push(d); }
  const genangan = E.add(null, new THREE.CircleGeometry(0.3, 24),
    E.std({ color: '#7ab8d4', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.6 }), 0, 0.015, 0, false);
  genangan.rotation.x = -Math.PI / 2; E.tembus.push(genangan);



  const labelInsert = E.add(null, new THREE.PlaneGeometry(0.56, 0.25),
    E.std({ map: E.kanvas(512, 232, (g) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 512, 232);
      g.strokeStyle = '#8a6a44'; g.lineWidth = 8; g.strokeRect(10, 10, 492, 212);
      g.fillStyle = '#3a2c1c'; g.textAlign = 'center';
      g.font = 'bold 92px sans-serif'; g.fillText('SARI', 256, 104);
      g.font = 'bold 56px sans-serif'; g.fillText('Gg. Kenanga No.7', 256, 188); }),
      roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.12 }), 0, 0, 0, false);
  labelInsert.visible = false;
  // helm Rian (biru, kering) untuk uji tukar: berdampingan dengan helm Ucup
  const helmRian = E.grup(null, 0, 0, 0);
  const cangkangR = E.add(helmRian, new THREE.SphereGeometry(0.21, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    E.std({ color: '#3a5a8a', roughness: 0.85, metalness: 0 }), 0, 0, 0);
  cangkangR.scale.set(1, 0.92, 1.12);
  const garisR = E.add(helmRian, new THREE.SphereGeometry(0.217, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    new THREE.MeshBasicMaterial({ color: '#10141c', side: THREE.BackSide }), 0, 0, 0, false);
  garisR.scale.set(1, 0.92, 1.12);
  E.cyl(helmRian, 0.205, 0.035, E.cat('#2a2a30', 0.6), 0, -0.055, 0, 24).scale.z = 1.12;
  helmRian.visible = false;

  // ---------- set jembatan (x=26) ----------
  const JB = 26;
  const beton = E.std({ color: '#5a5e6a', roughness: 1 }), besi = new THREE.MeshBasicMaterial({ color: '#171a20' }) // flat cel: nol specular, glitch dotted mati; // tanpa bump: sparkle dotted glitch di rail hilang (Gemini 00:35/00:40)
  E.box(null, 3.2, 0.18, 16, beton, JB, 0.55, -4, 0.02);
  // garis papan dek dibuang: aliasing dotted putih di kejauhan (glitch Gemini)
  for (const sx of [-1.05, 1.05]) E.box(null, 0.1, 0.025, 15.6, E.std({ color: '#8a7a4a', roughness: 1 }), JB + sx, 0.655, -4, 0.005);
  for (const sx of [-1.5, 1.5]) {
    E.box(null, 0.12, 0.12, 16, besi, JB + sx, 1.5, -4, 0.02);
    E.box(null, 0.09, 0.09, 16, besi, JB + sx, 1.08, -4, 0.02);
    for (let i = 0; i < 9; i++) E.cyl(null, 0.035, 0.95, besi, JB + sx, 1.1, -11.5 + i * 1.9, 8);
  }
  for (const z of [-9, -1]) E.box(null, 2.6, 1.1, 0.7, beton, JB, -0.05, z, 0.03);
  const sungai = E.add(null, new THREE.PlaneGeometry(30, 16),
    E.std({ color: '#14404e', roughness: 0.4, metalness: 0.05 }), JB, -0.55, -4, false);
  sungai.rotation.x = -Math.PI / 2;
  for (const sx of [-1.5, 1.5]) { E.cyl(null, 0.05, 2.6, besi, JB + sx, 1.9, 2.5, 8); E.bola(null, 0.1, E.neon('#ffd090', 2.6, 0.6), JB + sx, 3.25, 2.5); E.halo(null, '#ffb860', 1.6, JB + sx, 3.25, 2.7, 0.5); }
  const latarJ = E.kanvas(512, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#1c3c56'); gr.addColorStop(0.65, '#142c3e'); gr.addColorStop(1, '#0c2028'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256); g.fillStyle = '#e8ecd8'; g.beginPath(); g.arc(420, 44, 17, 0, 7); g.fill(); g.fillStyle = '#1c3c56'; g.beginPath(); g.arc(411, 38, 14, 0, 7); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(230,238,240,.75)'; g.fillRect((i * 67) % 512, (i * 31) % 90, 2, 2); } g.fillStyle = '#0e2a22'; for (let i = 0; i < 26; i++) { const x = i * 21 + (i % 3) * 5; g.beginPath(); g.arc(x, 198 - (i % 4) * 18, 36, 0, 7); g.fill(); g.fillRect(x - 3, 196, 6, 60); } for (let i = 0; i < 7; i++) { const x = 30 + i * 72; g.fillStyle = '#10222c'; g.fillRect(x, 168, 44, 62); g.beginPath(); g.moveTo(x - 5, 168); g.lineTo(x + 22, 146); g.lineTo(x + 49, 168); g.fill(); g.fillStyle = '#f0c068'; g.fillRect(x + 8, 184, 9, 11); g.fillRect(x + 27, 196, 9, 11); } });
  E.add(null, new THREE.PlaneGeometry(26, 10), E.std({ map: latarJ, roughness: 1, emissive: '#ffffff', emissiveMap: latarJ, emissiveIntensity: 0.42 }), JB, 3.4, -10.5, false);
  // bulan purnama + halo, kabut rendah, siluet pohon, lampu jalan jauh (Gemini: langit jembatan kosong)
  E.bola(null, 0.55, E.neon('#e8ecd8', 1.6, 0.5), JB + 4.6, 5.6, -9.8);
  E.halo(null, '#cfe0e8', 3.2, JB + 4.6, 5.6, -9.6, 0.35);
  for (let i = 0; i < 6; i++) { const kb = E.halo(null, '#8fb8c8', 4.5, JB - 3 + i * 1.3, 0.15, -6.5 - (i % 3), 0.1, 0.4); kb.scale.set(4.5, 1.1, 1); }
  for (const [px, pz, ph] of [[-3.4, -7.5, 3.4], [3.8, -8, 4], [-4.4, -5.5, 2.8], [4.6, -5, 3]]) {
    E.cyl(null, 0.09, ph * 0.55, E.std({ color: '#0e1c16', roughness: 1 }), JB + px, ph * 0.27 - 0.4, pz, 7);
    E.bola(null, ph * 0.34, E.std({ color: '#12261c', roughness: 1 }), JB + px, ph * 0.72, pz).scale.y = 1.25;
  }
  for (const [lx, lz] of [[-2.6, -6], [2.8, -7.5]]) {
    E.cyl(null, 0.04, 2.4, besi, JB + lx, 0.9, lz, 8);
    E.bola(null, 0.09, E.neon('#ffd090', 2.2, 0.6), JB + lx, 2.15, lz);
    E.halo(null, '#ffb860', 1.3, JB + lx, 2.15, lz + 0.15, 0.4);
  }
  // pantulan sungai strip dibuang: sumber garis dotted putih DOF (Gemini glitch)
  E.lampu(null, '#ffb060', 14, JB, 3.1, 2.8, 10);
  E.kontak(null, JB, 0.66, -1, 3.4, 5);

  // motor ojek Ucup untuk cutaway kilas balik penumpang (Gemini 00:28-00:34)
  const motor = E.grup(null, JB - 0.55, 0.64, -1.15);
  const banM = E.cat('#18181c', 0.9), bodiM = E.std({ color: '#2a6a4a', roughness: 0.8, metalness: 0 });
  for (const dz of [-0.52, 0.52]) { const ban = E.cyl(motor, 0.27, 0.09, banM, 0, 0.27, dz, 20); ban.rotation.z = Math.PI / 2;
    const velg = E.cyl(motor, 0.13, 0.1, E.cat('#8a8e96', 0.6), 0, 0.27, dz, 14); velg.rotation.z = Math.PI / 2; }
  const bodi = E.box(motor, 0.3, 0.34, 1.05, bodiM, 0, 0.52, 0.02, 0.06); bodi.rotation.x = 0.06;
  const garisMotor = E.box(motor, 0.325, 0.365, 1.075, new THREE.MeshBasicMaterial({ color: '#0e1a12', side: THREE.BackSide }), 0, 0.52, 0.02, 0.06, false); garisMotor.rotation.x = 0.06;
  E.box(motor, 0.26, 0.09, 0.55, E.cat('#22202a', 0.9), 0, 0.74, 0.18, 0.03); // jok
  const stang = E.cyl(motor, 0.025, 0.52, E.cat('#3a3e46', 0.6), 0, 0.92, -0.5, 8); stang.rotation.z = Math.PI / 2;
  const leher = E.cyl(motor, 0.035, 0.5, bodiM, 0, 0.72, -0.5, 8); leher.rotation.x = 0.35;
  E.bola(motor, 0.075, E.neon('#ffe8b0', 1.8, 0.6), 0, 0.8, -0.62); // lampu depan
  E.halo(motor, '#ffd090', 0.7, 0, 0.8, -0.72, 0.4);
  motor.visible = false;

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
    let u = 64; g.font = `bold ${u}px Judul`; u = Math.min(u, u * 940 / g.measureText(t.replaceAll('*', '')).width); g.font = `bold ${u}px Judul`;
    const bg = t.split('*'); let sorot = false; let x = 540 - g.measureText(bg.join('')).width / 2; const y = 1420; // area aman 26% dari bawah, di atas UI Shorts (Gemini)
    bg.forEach((b, k) => { if (k) sorot = !sorot; teks(g, b, x, y, u, sorot ? (t.startsWith('"') ? '#ffd23e' : '#ff5040') : '#ffffff'); g.font = `bold ${u}px Judul`; x += g.measureText(b).width; }); };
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

  return (sMentah) => {
    // proof memadatkan VO asli: 0-5,5 hook/menunjuk, 6,66-8,64 usap,
    // 10,38-12,74 tukar. Dialog drama dibuang dari proof, aksi diuji.
    const s = sMentah < 5.5 ? sMentah : sMentah < 7.48 ? sMentah + 1.16 : sMentah + 2.9;
    const kilasBalik = s >= 28.9 && s < 33.4; // cutaway pengakuan Ucup (Gemini)
    const diJembatan = kilasBalik || (s >= T.n04 && s < T.n04 + 12);
    const diRumah = s >= T.n04 + 12 && s < T.n06;
    const cx = diJembatan ? JB : diRumah ? RM : 0;
    // Aturan bos: narasi = medium utuh (kamera mundur, tokoh tidak
    // tertutup meja/pelanggan, interior terbaca); dialog = close-up
    // ke karakter yang ngomong (lipsync terbaca).
    // SHOT PER FRASA (perbaikan prioritas vs referensi): cut keras tiap
    // subjek/kata kerja 1,5-3,5 dtk, satu subjek besar, kamera diam +
    // push pelan 5% saja. Pan/sway pengisi gerak proof lama dibuang;
    // gerak dari badan, tangan, helm, tetes, wajah.
    const SHOT = [
      // [mulai, pos kamera, lihat, fov] BLOCKING: kamera di dalam kelompok,
      // sumbu diagonal >=30 derajat, foreground terpotong sengaja, tokoh
      // bertumpuk beda kedalaman, eyeline menyamping ke target.
      [0, [0.95, 1.35, 1.55], [0, 0.95, -0.22], 38],           // ECU helm saja: bukti menangis, nol tokoh menumpuk
      [1.62, [-0.1, 1.2, 2.05], [0.58, 1.0, 0.52], 36],    // ECU Ucup ngakak profil, tatap helm di luar frame kiri
      [3.18, [-0.05, 1.3, 2.35], [-0.28, 0.98, -0.1], 40],   // Laras sendiri profil menunjuk, helm di depannya
      [6.66, [0.35, 1.35, 1.95], [0.18, 0.95, -0.15], 38],     // INSERT usap: helm besar + tangan Ucup kontak
      [10.38, [-0.55, 1.35, 2.85], [-0.5, 0.9, -0.2], 40],   // Rian sendiri menukar dua helm di meja
      [12.74, [-1.8, 1.56, 2.05], [-0.3, 0.98, -0.22], 38],    // insert dua helm POV diagonal, bahu Rian foreground
      [13.84, [2.9, 1.7, 4.3], [1.35, 1.0, -0.6], 42],     // Galih keluar counter mendekati kamera, tiang sudah keluar frame
      [16.02, [-0.9, 1.6, 3.5], [0.9, 1.18, 0.02], 40],    // Galih angkat+balik helm di samping wajah, bukan menutupi
      [17.48, [2.6, 1.66, 3.15], [0.8, 1.34, 0.05], 40],     // INSERT telinga menempel profil, helm samping kepala
      [18.28, [2.45, 1.68, 3.9], [0.1, 1.06, -0.28], 42],    // reaksi kelompok medium-wide, helm di tangan Galih kanan
      [21.76, [1.95, 1.42, 2.25], [0.72, 1.14, 0.22], 40],    // INSERT label dipegang: label besar tengah, wajah Galih tepi
      [23.64, [1.85, 1.4, 2.05], [0.72, 1.14, 0.22], 40],    // INSERT label alamat terbaca penuh
      [25.2, [-1.5, 1.55, 2.85], [0.56, 1.1, 0.3], 40],        // Ucup pucat medium
      [27.38, [-1.5, 1.55, 2.85], [0.56, 1.1, 0.3], 40],      // dialog Ucup pengakuan mulai
      [28.9, [JB + 2.7, 2.05, 3.7], [JB - 0.45, 1.35, -1.15], 44], // CUTAWAY kilas balik: motor di jembatan, kunti penumpang belakang
      [31.6, [JB - 2.5, 1.95, 2.6], [JB - 0.4, 1.25, -1.3], 44], // kilas balik: jok belakang kosong, helm tertinggal di motor
      [33.4, [-1.5, 1.55, 2.85], [0.56, 1.1, 0.3], 40],      // kembali Ucup menyelesaikan pengakuan
      [34.96, [JB + 1.7, 2.05, 4.4], [JB - 0.3, 1.05, -1.2], 44], // jembatan wide establishing: bulan kabut pohon lampu terbaca
      [37.54, [JB - 1.75, 1.8, 3.3], [JB + 0.42, 1.35, -0.45], 40],// Ucup angkat helm DI SAMPING kepala, tidak jadi topeng
      [39.82, [JB - 1.45, 1.95, 4.1], [JB + 0.45, 1.3, -2.4], 42],  // over-shoulder kelompok -> kunti ujung sumbu, helm turun
      [41.76, [JB + 1.55, 1.8, 0.35], [JB + 0.5, 1.38, -2.6], 40],// INSERT kuntilanak menunjuk gang: lengan terulur ke arah gang
      [43.9, [JB + 1.5, 1.78, 3.7], [JB - 1.05, 1.12, 0.45], 42],  // cengkeram Laras medium, Rian utuh dalam frame
      [45.4, [JB + 2.05, 2.05, 1.3], [JB - 0.85, 1.02, 0.2], 44], // sembunyi medium: Ucup intip bahu Galih, helm kecil bawah
      [46.82, [RM - 2.2, 1.8, 3.6], [RM + 0.2, 0.95, -1.6], 40],     // rumah pagar diagonal foreground
      [49.64, [RM + 2.1, 1.55, 2.9], [RM + 0.3, 0.85, -1.9], 40],
      [52.92, [RM + 1.95, 1.45, 2.2], [RM + 0.55, 0.68, -1.8], 40],
      [54.28, [RM - 0.6, 1.5, 2.3], [RM + 0.95, 1.0, -1.25], 38],    // dialog Ucup reverse bahu Galih
      [56.96, [RM - 1.7, 1.6, 2.6], [RM + 0.15, 0.95, -2.8], 40],
      [63.26, [RM + 1.35, 1.5, 0.6], [RM + 0.1, 1.12, -3.0], 38],    // terima kasih reverse over-shoulder Ucup
      [64.94, [2.32, 1.66, 3.65], [0.08, 1.08, -0.3], 40],
      [73.64, [-1.32, 1.52, 2.25], [0.56, 1.12, 0.3], 38],
      [77.35, [1.55, 1.55, 2.6], [0.1, 1.08, -0.2], 40],
    ];
    let si = 0; while (si < SHOT.length - 1 && s >= SHOT[si + 1][0]) si++;
    const sh = SHOT[si], shAkhir = si < SHOT.length - 1 ? SHOT[si + 1][0] : T.akhir;
    const kamera = { pos: [...sh[1]], lihat: [...sh[2]], fov: sh[3] };
    const kk = Math.min(1, Math.max(0, (s - sh[0]) / Math.max(0.5, shAkhir - sh[0])));
    const dorong = 0.08 * kk;
    kamera.pos = kamera.pos.map((v, i) => v + (kamera.lihat[i] - v) * dorong);
    const dekat = sh[3] <= 38;
    const cuaca = 'warkopHororTerang';
    return { cuaca, kamera, fokus: Math.hypot(...kamera.pos.map((v, i) => v - kamera.lihat[i])), lukis: // DOF lembut (Gemini)
       (g) => subtitle(g, s),
      gerak: (c) => {
        bohlamW.forEach((g, i) => { g.rotation.z = Math.sin(s * 1.4 + i * 2.1) * 0.07 + kejut(s) * 0.02; g.rotation.x = Math.cos(s * 1.1 + i) * 0.04; });
        const warkop = !diJembatan && !diRumah;
        galih.grup.visible = true; laras.grup.visible = true; ucup.grup.visible = true;
        rian.grup.visible = true; kunti.grup.visible = kilasBalik || (diJembatan && s >= 39.5) || diRumah;
        motor.visible = kilasBalik;
        // STATE HELM EKSKLUSIF (verdict bos): satu state pada satu waktu.
        // meja warkop (lepas) -> diusap -> digeser Rian -> diangkat Galih
        // dibalik -> DITARUH lagi di meja (lepas) -> dibawa Ucup jembatan
        // -> diangkat -> dibawa ke rumah -> DITARUH di tanah depan pagar
        // (turun terlihat, tangan lepas, Ucup mundur) -> diambil kunti.
        const lerp = (a, b, k) => a + (b - a) * k;
        // jalur helm per kata kerja: meja -> diangkat Galih -> telinga ->
        // label -> ditaruh lagi -> dibawa/di angkat jembatan -> pagar -> kunti
        const jalur = (s, titik) => { let i = 0; while (i < titik.length - 1 && s >= titik[i + 1][0]) i++;
          if (i >= titik.length - 1) return titik[titik.length - 1].slice(1);
          const [t0, ...p0] = titik[i], [t1, ...p1] = titik[i + 1];
          const k = M(t0, t1, s); return p0.map((v, j) => v + (p1[j] - v) * k); };
        let menangis = s < T.n05;
        const [hx, hy, hz] = jalur(s, [
          [0, 0.0, 0.94, -0.22], [11.04, 0.0, 0.94, -0.3], [11.9, -0.58, 1.02, -0.36], [12.74, -0.58, 0.94, -0.36], [13.84, -0.58, 0.94, -0.36], [16.02, 0.0, 1.02, -0.22],
          [16.9, 0.62, 1.28, 0.3], [17.48, 0.62, 1.28, 0.3], // helm di samping Galih, wajah bersih
          [17.9, 0.66, 1.44, 0.34], [18.28, 0.66, 1.44, 0.34], // telinga menempel dari samping
          [19.0, 0.8, 1.3, -0.08], [24.8, 0.8, 1.3, -0.08], [25.6, 0.0, 1.02, -0.22], [26.5, 0.0, 1.02, -0.22],
          [27.38, 0.0, 1.02, -0.22], [34.96, 0.0, 1.02, -0.22],
          [35.6, JB + 0.3, 1.28, -0.35], [37.54, JB + 0.3, 1.28, -0.35],
          [38.4, JB + 1.02, 1.92, -0.42], [39.82, JB + 1.02, 1.92, -0.42], // diangkat di samping kepala Ucup
          [40.6, JB - 0.28, 1.18, -0.32], [46.82, JB - 0.34, 1.06, -0.18],
          [47.6, RM + 0.55, 0.95, -1.45], [52.92, RM + 0.55, 0.95, -1.45],
          [54.28, RM + 0.18, 0.15, -2.15], [56.96, RM + 0.18, 0.15, -2.15],
          [59.2, RM + 0.1, 0.9, -2.95], [64.94, RM + 0.1, 0.9, -2.95],
        ]);
        const dibalik = M(16.32, 17.2, s) * (1 - M(26.5, 27.38, s));
        let miringX = dibalik * 0.95, putar = lerp(0.4, Math.PI, dibalik);
        const usapK = M(6.66, 7.1, s) * (1 - M(8.3, 8.64, s));
        miringX += Math.sin(s * 6) * 0.07 * usapK;
        if (s >= T.n05) menangis = false;
        helm.position.set(hx, hy + (menangis ? Math.abs(Math.sin(s * 7.3)) * 0.006 : 0), hz);
        helm.rotation.y = putar; helm.rotation.x = miringX;
        helm.rotation.z = menangis ? Math.sin(s * 9.1) * 0.02 : 0;
        helm.scale.setScalar(warkop ? 1.18 : 1.6);
        helm.visible = !(s >= T.n06);
        if (kilasBalik) { helm.position.set(JB - 0.55, 1.52, -0.72); helm.rotation.set(0.15, 0.4, 0); helm.scale.setScalar(1.35); } // helm tertinggal di jok motor
        labelInsert.visible = s >= 21.76 && s < 25.2;
        labelInsert.position.set(hx + 0.18, hy - 0.02, hz + 0.5); labelInsert.rotation.y = 0.45;
        labelInsert.rotation.x = -0.18;
        // helm Rian kering: digeser masuk berdampingan, lalu diambil lagi
        const tukarK = M(11.04, 11.9, s);
        helmRian.visible = s >= 10.38 && s < 17.8;
        helmRian.position.set(lerp(-0.58, 0.02, tukarK), 0.94 + Math.sin(tukarK * Math.PI) * 0.07, -0.12);
        helmRian.rotation.y = 0.5; helmRian.scale.setScalar(1.18);
        genangan.position.set(hx, (diJembatan ? 0.66 : diRumah ? 0.015 : 0.885), hz + 0.15);
        genangan.scale.setScalar(0.62 + Math.sin(s * 3.4) * 0.07);
        genangan.visible = !kilasBalik && menangis && ((warkop && s < 16.02) || (diRumah && s >= 54.28));
        tetes.forEach((d, i) => {
          const f = ((s * 1.5 + i / 7) % 1);
          d.visible = menangis;
          d.position.set(Math.sin(i * 2.4) * 0.09, -0.07 - f * 0.1, 0.17); d.scale.set(0.75, 1.25, 0.75);
          d.material.opacity = 0.85 * (1 - f * 0.5);
        });

        if (warkop && s < T.n04) {
          // berhadapan mengelilingi helm di meja: Laras kiri menunjuk,
          // Ucup kanan mengusap, Rian kiri jauh menukar, Galih keluar
          // counter menguji sendiri. Tatapan ke helm/lawan, bukan kamera.
          const tunjukK = M(3.18, 3.62, s) * (1 - M(6.66, 7.2, s));
          ucup.set({ pos: [0.58, 0, 0.52], s, miring: s < 3.18 ? Math.sin(s * 9) * 0.07 : 0, wajah: s < 8.64 ? 'ngakak' : s < 10.38 ? 'sokYakin' : s < 13.84 ? 'curiga' : s < 21.76 ? 'kaget' : 'panik',
            lihat: s < 8.64 ? [-14, 8] : s < 16.02 ? [-16, 10] : [10, 2],
            gerak: { ...idle(s, 6.5), duduk: 1, sudut: -0.85, arah: -0.95, tanganBesar: true,
              lenganKiri: campur(TURUN, [[165, 355], [230 + Math.sin(s * 7.5) * 72, 228 + Math.cos(s * 7.5) * 22]], usapK),
              mulut: s < 8.64 ? null : lipsync(s, T.m01, T.n03) } });
          if (s >= T.m02) ucup.set({ pos: [0.58, 0, 0.52], s, wajah: 'panik', lihat: [-8, 6],
            gerak: { ...idle(s, 6.5), duduk: 1, mulut: lipsync(s, T.m02, T.n04) } });
          laras.set({ pos: [-0.45, 0, 0.18], s, wajah: s < 10.38 ? 'panik' : s < 13.84 ? 'curiga' : 'panik',
            lihat: [15, 9],
            gerak: { ...idle(s, 1.3), duduk: 1, sudut: 0.85, arah: 0.85, tanganBesar: true,
              lenganKiri: campur(TURUN, [[-60, 380], [-215 + Math.sin(s * 5.2) * 10, 285 + Math.cos(s * 5.2) * 8]], tunjukK),
              mulut: lipsync(s, T.f01, T.n02) } });
          const dorongK = M(10.55, 11.04, s) * (1 - M(12.2, 12.74, s));
          rian.set({ pos: [-0.85, 0, 0.35], s, wajah: s < 12.74 ? 'datar' : s < 16.02 ? 'curiga' : 'waspada',
            lihat: [16, 9],
            gerak: { ...idle(s, 2.6), duduk: 1, sudut: 0.8, arah: 0.8, tanganBesar: true,
              lenganKanan: campur(TURUN, [[175, 355], [255 + Math.sin(s * 3.1) * 10, 268]], dorongK),
              mulut: tertutup } });
          // Galih keluar dari belakang counter (13,84-16,02) mengelilingi
          // ujung meja, lalu berdiri di depan samping Ucup menguji helm
          const [gx, gz] = jalur(s, [[0, 0.95, -1.28], [13.84, 0.95, -1.28],
            [14.6, 1.66, -0.8], [15.4, 1.66, 0.32], [16.02, 1.04, 0.18], [34.96, 1.04, 0.18]]);
          const pegangK = M(16.02, 16.7, s) * (1 - M(26.5, 27.38, s));
          galih.set({ pos: [gx, 0, gz], s, jalan: s >= 13.84 && s < 16.02,
            wajah: s < 12.74 ? 'bingung' : s < 21.76 ? 'waspada' : s < 27.38 ? 'panik' : 'waspada',
            lihat: s < 16.02 ? [-14, 8] : [-10, 10],
            gerak: { ...idle(s, 0),
              lenganKiri: campur(TURUN, [[150, 430], [205, 408]], pegangK),
              mulut: tertutup } });
        } else if (kilasBalik) {
          // kilas balik: Ucup di motor, kunti penumpang belakang lalu hilang,
          // helm tertinggal di jok. Galih/Laras/Rian tidak ada di ingatan ini.
          galih.grup.visible = false; laras.grup.visible = false; rian.grup.visible = false;
          const hilangK = M(30.9, 31.6, s);
          ucup.set({ pos: [JB - 1.0, 1.02, -1.32], s, wajah: s < 30.9 ? 'datar' : 'kaget',
            lihat: s < 30.9 ? [0, 2] : [14, 4],
            gerak: { ...idle(s, 6.5), duduk: 1, mulut: tertutup } });
          kunti.set({ pos: [JB - 0.3, 0.82 + Math.sin(s * 1.6) * 0.05, -0.78], s,
            wajah: 'menatap', miring: 0.1, lihat: [0, 4],
            gerak: { melayang: 1, goyang: s * 0.7, mulut: tertutup } });
          kunti.grup.visible = hilangK < 1;
          kunti.grup.position.y += hilangK * 0.5;
        } else if (diJembatan) {
          const angkatK = M(37.54, 38.4, s) * (1 - M(39.82, 40.6, s));
          const sembunyiK = M(43.9, 45.4, s); const mundurK = M(40.6, 41.76, s);
          ucup.set({ pos: [lerp(lerp(JB + 0.42, JB - 0.02, mundurK), JB - 1.02, sembunyiK), 0.64, lerp(lerp(-0.42, -0.6, mundurK), 0.32, sembunyiK)], s,
            jalan: s >= 43.9 && s < 45.4, wajah: s < 41.76 ? 'panik' : 'ngeri',
            lihat: s < 41.76 ? [-8, -8] : [12, -6],
            gerak: { ...idle(s, 6.5),
              lenganKiri: campur(campur(TURUN, [[150, 440], [195, 430]], M(34.96, 35.6, s)), [[160, 400], [215, 300]], angkatK),
              mulut: tertutup } });
          galih.set({ pos: [JB - 0.5, 0.64, -0.05], s, wajah: s < 41.76 ? 'waspada' : 'panik',
            lihat: [12, -6], gerak: { ...idle(s, 0), mulut: tertutup } });
          const cengkeramK = M(43.9, 44.4, s);
          laras.set({ pos: [JB - 1.0, 0.64, 0.85], s, wajah: s < 41.76 ? 'panik' : 'ngeri',
            lihat: [14, -6],
            gerak: { ...idle(s, 1.3),
              lenganKiri: campur(TURUN, [[150, 445], [208, 452]], cengkeramK),
              mulut: tertutup } });
          rian.set({ pos: [JB - 1.38, 0.64, 0.25], s, wajah: s < 41.76 ? 'curiga' : 'panik',
            lihat: [14, -6], gerak: { ...idle(s, 2.6), mulut: tertutup } });
          kunti.set({ pos: [JB + 0.55 + Math.sin(s * 0.8) * 0.06, 0.92 + Math.sin(s * 1.6) * 0.07, -2.6], s,
            wajah: 'menatap', kanan: s >= 41.76 ? 'tunjuk' : undefined, miring: 0.14 + Math.sin(s * 1.3) * 0.09, lihat: [-8, 6],
            gerak: { melayang: 1, goyang: s,
              lenganKanan: campur(TURUN, [[170, 415], [262 + Math.sin(s * 2.6) * 10, 348]], M(41.76, 42.3, s)), // menunjuk gang tegas terulur
              lenganKiri: campur(TURUN, [[150, 440], [120, 470]], M(41.76, 42.3, s)),
              mulut: tertutup } });
        } else if (diRumah) {
          const letakK = M(T.n04 + 14.5, T.n04 + 17.5, s);
          const lepasK = M(T.n04 + 17.8, T.n04 + 18.8, s);
          ucup.set({ pos: [RM + 0.88 + lepasK * 0.12, -0.2 * (M(T.n04 + 14, T.n04 + 15.5, s) * (1 - M(T.n04 + 18.2, T.n04 + 19.4, s))), -1.45 + lepasK * 0.2], s, wajah: s < T.n05 ? 'panik' : 'lega', kanan: 'pegang', lihat: [-8, 8],
            gerak: { ...idle(s, 6.5), jongkok: M(T.n04 + 14, T.n04 + 15.5, s) * (1 - M(T.n04 + 18.2, T.n04 + 19.4, s)), lenganKanan: campur(campur(PEGANG, [[170, 480], [150, 560]], letakK), TURUN, lepasK), mulut: lipsync(s, T.m03, T.n05) } });
          galih.set({ pos: [RM - 0.85, 0, -1.35], s, wajah: s < T.n05 ? 'panik' : 'lega', lihat: tatap(s, 3.3, [[12, 4], [14, 8], [6, 0], [12, 6]]),
            gerak: { ...idle(s, 0), mulut: tertutup } });
          laras.set({ pos: [RM - 1.45, 0, -1.1], s, wajah: s < T.n05 ? 'panik' : 'lega', kiri: 'pegang', lihat: tatap(s, 1.1, [[14, 4], [16, 8], [8, 0], [14, 6]]),
            gerak: { ...idle(s, 1.3), mulut: tertutup } });
          rian.set({ pos: [RM - 1.95, 0, -1.25], s, wajah: s < T.n05 ? 'panik' : 'lega', lihat: [14, 6],
            gerak: { ...idle(s, 2.6), mulut: tertutup } });
          kunti.set({ pos: [RM + 0.1 + Math.sin(s * 0.7) * 0.06, (s < T.n05 ? 0.42 : 0.3) + Math.sin(s * 1.5) * 0.06, -3.0], s, wajah: s < T.n05 ? 'menatap' : 'senyumSeram', miring: 0.12 + Math.sin(s * 1.2) * 0.08, lihat: tatap(s, 4.4, [[0, 6], [-6, 10], [6, 8], [0, 6]]),
            gerak: { melayang: 1, goyang: s * 0.7, lenganKanan: campur(TURUN, PEGANG, M(T.n05 + 1, T.n05 + 2.2, s)), mulut: lipsync(s, T.f02, T.n06) } });
        } else {
          // kembali warkop: bangku kering, Ucup seruput kopi humor penutup
          ucup.set({ pos: [0.58, 0, 0.52], s, wajah: s < T.m04 ? 'lega' : 'sokYakin', kanan: 'seruput', lihat: tatap(s, 0.4, [[-8, 4], [0, -4], [-10, 6], [6, 0]]),
            gerak: { ...idle(s, 6.5), duduk: 1, mulut: lipsync(s, T.m04, T.n07) } });
          laras.set({ pos: [-0.66, 0, 0.08], s, wajah: 'lega', kanan: 'pegang', lihat: tatap(s, 1.1, [[12, 4], [4, 8], [14, 6], [0, 0]]),
            gerak: { ...idle(s, 1.3), duduk: 1, mulut: tertutup } });
          rian.set({ pos: [-1.32, 0, 0.72], s, wajah: s < T.m04 ? 'datar' : 'tawa', lihat: tatap(s, 2.2, [[14, 4], [6, 8], [16, 6], [0, 0]]),
            gerak: { ...idle(s, 2.6), duduk: 1, mulut: tertutup } });
          galih.set({ pos: [1.04, 0, 0.18], s, wajah: s < T.n07 ? 'senyum' : 'sokYakin', kanan: 'pegang', lihat: tatap(s, 3.3, [[-10, 4], [-4, 8], [0, 0], [-12, 6]]),
            gerak: { ...idle(s, 0), mulut: tertutup } });
        }
        if (s < 12.74) { // PROOF: satu subjek per frasa, tidak menumpuk
          galih.grup.visible = false; kunti.grup.visible = false;
          ucup.grup.visible = (s >= 1.62 && s < 3.18) || (s >= 6.66 && s < 8.64);
          laras.grup.visible = s >= 3.18 && s < 5.5;
          rian.grup.visible = s >= 10.38;
          if (s >= 6.66 && s < 8.64) ucup.grup.position.set(0.42, 0, 0.28);
          if (s >= 3.18 && s < 5.5) laras.grup.position.x += M(3.18, 3.62, s) * 0.14;
        }
        // napas skala badan: bob + miring halus tiap tokoh beda fase,
        // kaki tetap di bangku/tanah (amplitudo kecil, bukan melompat)
        [[galih, 0], [laras, 1.3], [rian, 2.6], [ucup, 6.5]].forEach(([tokoh, f]) => {
          if (!tokoh.grup.visible) return;
          tokoh.grup.position.y += (0.5 + 0.5 * Math.sin(s * 1.9 + f)) * 0.04 + Math.max(0, kejut(s)) * 0.012;
          tokoh.grup.rotation.z = Math.sin(s * 0.83 + f) * 0.022;
        });
      } };
  };
}
