// Still frame pertama episode ketukan atap warkop V4, mengikuti referensi
// warkop nomor 9 pilihan bos: interior kayu malam, meja panjang kayu sebagai
// bentuk utama, dinding papan + rak + rentengan sachet, bohlam gantung hangat
// berderet, tiang kayu. Bahasa visualnya saja yang diambil; tokoh Galih dan
// Bu Lastri, komposisi hook gate kita. Horor dari ekspresi takut mendongak ke
// atap, kontras hangat interior vs bukaan hujan biru gelap di kiri.
// Cuaca 'warkop9' di cuaca.js (hujan digambar sendiri di bukaan saja).
// PROOF GERAK: segmen episode 20.24-35.90 (ketuk dua dijawab tiga ->
// geser bangku -> tukar tempat -> ketukan menyeberang). Waktu lokal 0 =
// waktu episode 20.24. Terang v3/komposisi/caption sama, geraknya baru.
export const durasi = 20;
const OFFSET = 59; // PROOF REVEAL segmen episode 59-79
// PROOF KEDIP: segmen sama 11.82-27.48. Kedip mata alami jarang tak serempak,
// lampu goyang lambat, hujan wrap per butir. Track mulut TIDAK berubah.
// Track mulut terukur envelope VO + vokal suku kata (buat-track.py).
const TRACK_MULUT = {"g": [[690, [[0.0, 1.0], [0.0, 1.0], [0.261, 0.891], [0.741, 0.55], [0.921, 0.55], [0.799, 0.55], [0.814, 0.55], [1.0, 0.55], [0.995, 0.55], [0.848, 0.55], [0.769, 0.55], [0.539, 0.55], [1.0, 0.55], [1.0, 0.55], [0.904, 0.55], [0.407, 0.646], [0.183, 0.789], [0.082, 0.9], [0.037, 0.9], [0.553, 0.9], [0.514, 0.888], [0.387, 0.721], [0.174, 0.554], [0.924, 0.55], [0.888, 0.55], [0.814, 0.55], [0.844, 0.55], [0.806, 0.55], [0.844, 0.55], [0.38, 0.55], [0.171, 0.55], [0.247, 0.274], [0.36, 0.12], [0.676, 0.12], [0.51, 0.12], [0.492, 0.12], [0.483, 0.149], [0.297, 0.294], [0.134, 0.439], [0.06, 0.55], [0.26, 0.55], [0.749, 0.55], [0.766, 0.55], [0.658, 0.654], [0.669, 0.836], [0.301, 1.0], [0.304, 1.0], [0.137, 1.0], [0.062, 1.0]]]], "l": [[82, [[0.0, 0.22], [0.0, 0.22], [0.039, 0.22], [0.018, 0.22], [0.442, 0.22], [0.199, 0.22], [0.265, 0.279], [0.459, 0.493], [0.215, 0.706], [0.097, 0.92], [0.298, 1.0], [0.384, 0.993], [0.173, 0.9], [0.209, 0.9], [0.533, 0.9], [0.24, 0.621], [0.108, 0.144], [0.567, 0.12], [0.538, 0.12], [0.242, 0.12], [0.109, 0.12], [0.522, 0.121], [0.589, 0.252], [0.265, 0.383], [0.119, 0.513], [0.054, 0.603], [0.341, 0.9], [0.429, 0.9], [0.726, 0.9], [0.786, 0.9], [0.651, 0.9], [0.549, 0.9], [0.247, 0.9], [0.111, 0.9]]], [357, [[0.0, 0.12], [0.0, 0.12], [0.117, 1.0], [0.338, 1.0], [0.316, 1.0], [0.277, 1.0], [0.125, 0.673], [0.056, 0.338], [0.152, 0.22], [0.502, 0.22], [0.236, 0.22], [0.157, 0.22], [0.274, 0.22], [0.754, 0.43], [0.339, 0.674], [0.153, 0.919], [0.069, 1.0], [0.445, 1.0], [0.263, 0.958], [0.277, 0.9], [0.513, 0.901], [0.245, 1.0], [0.324, 1.0], [0.352, 1.0], [0.285, 1.0], [0.128, 0.743], [0.058, 0.368], [0.026, 0.12], [0.655, 0.12], [0.631, 0.12], [0.681, 0.12], [0.308, 0.12], [0.139, 0.12], [0.062, 0.12]]], [1200, [[0.0, 0.55], [0.0, 0.55], [0.512, 0.55], [0.23, 0.608], [0.104, 0.791], [0.047, 0.9], [0.451, 0.868], [0.672, 0.55], [0.781, 0.55], [0.929, 0.55], [0.827, 0.55], [0.783, 0.541], [0.742, 0.385], [0.334, 0.229], [0.15, 0.55], [0.696, 0.55], [0.417, 0.55], [0.464, 0.55], [0.554, 0.55], [1.0, 0.55], [1.0, 0.531], [1.0, 0.447], [0.573, 0.363], [0.258, 0.279], [0.116, 0.22], [0.052, 0.22], [1.0, 0.22], [0.51, 0.404], [0.285, 0.55], [0.963, 0.55], [0.791, 0.338], [0.75, 0.22], [0.672, 0.22], [0.724, 0.22], [0.692, 0.296], [0.453, 0.455], [0.204, 0.55], [0.092, 0.55], [0.348, 0.55], [0.439, 0.55], [0.284, 0.55], [0.128, 0.55]]]], "r": [[254, [[0.0, 0.55], [0.0, 0.55], [0.186, 0.55], [0.143, 0.55], [0.064, 0.654], [0.029, 0.859], [0.182, 1.0], [0.349, 1.0], [0.334, 1.0], [0.321, 1.0], [0.291, 1.0], [0.131, 1.0], [0.059, 1.0], [0.107, 1.0], [0.326, 1.0], [0.232, 0.884], [0.155, 0.73], [0.097, 0.576], [0.044, 0.422], [0.02, 0.268], [0.009, 0.12], [0.004, 0.12], [0.002, 0.413], [0.001, 1.0], [0.125, 1.0], [0.235, 1.0], [0.427, 1.0], [0.369, 1.0], [0.375, 1.0], [0.406, 1.0], [0.433, 1.0], [0.354, 0.93], [0.332, 0.762], [0.313, 0.594], [0.141, 0.425], [0.063, 0.257], [0.029, 0.12], [0.013, 0.12], [0.647, 0.12], [0.651, 0.12], [0.637, 0.12], [0.757, 0.12], [0.548, 0.12], [0.247, 0.12]]], [765, [[0.0, 0.9], [0.0, 0.9], [0.0, 0.9], [0.391, 0.9], [0.551, 0.9], [0.371, 0.9], [0.448, 0.9], [0.38, 0.9], [0.732, 0.895], [0.582, 0.798], [0.262, 0.7], [0.118, 0.602], [0.053, 0.55], [1.0, 0.55], [0.913, 0.55], [0.681, 0.55], [0.306, 0.55], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.5], [0.0, 0.12], [0.0, 0.12], [0.514, 0.12], [0.585, 0.12], [0.263, 0.181], [0.118, 0.554], [0.053, 0.928], [0.273, 1.0], [0.516, 1.0], [0.232, 0.851], [0.104, 0.557], [0.741, 0.55], [1.0, 0.55], [0.701, 0.55], [0.987, 0.597], [0.932, 0.779], [0.732, 0.96], [0.329, 0.842], [0.148, 0.12], [0.654, 0.12], [0.294, 0.603], [0.132, 1.0], [0.209, 1.0], [0.324, 1.0], [0.339, 1.0], [0.153, 0.836], [0.069, 0.646], [0.031, 0.55], [0.811, 0.55], [0.52, 0.55], [0.234, 0.55]]]], "d": [[1105, [[0.0, 0.22], [0.315, 0.22], [0.179, 0.22], [0.081, 0.22], [0.148, 0.22], [0.067, 0.22], [0.417, 0.22], [0.772, 0.22], [0.347, 0.22], [0.302, 0.349], [0.136, 0.5], [0.061, 0.55], [0.597, 0.55], [0.579, 0.463], [0.261, 0.189], [0.216, 0.9], [0.605, 0.9], [0.47, 0.9], [0.446, 0.9], [0.646, 0.9], [0.636, 0.636], [0.392, 0.355], [0.242, 0.12], [0.271, 0.12], [0.235, 0.12], [0.185, 0.12], [0.083, 0.12]]], [1354, [[0.0, 1.0], [0.0, 1.0], [0.426, 1.0], [0.307, 1.0], [0.302, 0.832], [0.15, 0.636], [0.422, 0.55], [0.518, 0.55], [0.696, 0.55], [1.0, 0.55], [1.0, 0.569], [0.991, 0.686], [0.931, 0.802], [0.484, 0.9], [0.433, 0.9], [0.417, 0.9], [0.432, 0.817], [0.367, 0.625], [0.325, 0.55], [0.217, 0.431], [0.098, 0.12], [0.044, 0.652], [0.02, 0.9], [0.34, 0.9], [0.192, 0.9], [0.086, 0.9], [0.311, 0.9], [0.468, 0.9], [0.211, 0.9], [0.482, 0.9], [0.776, 0.705], [0.349, 0.456], [0.247, 0.22], [0.656, 0.22], [0.631, 0.22], [0.546, 0.22], [0.285, 0.22], [0.851, 0.358], [0.383, 0.617], [0.172, 0.875], [0.078, 1.0], [0.42, 1.0], [0.388, 0.821], [0.287, 0.285], [0.702, 0.22], [0.623, 0.22], [0.669, 0.22], [0.64, 0.22], [0.609, 0.22], [0.597, 0.22], [0.636, 0.22], [0.649, 0.22], [0.292, 0.22]]], [2475, [[0.0, 0.22], [0.513, 0.22], [0.658, 0.22], [0.631, 0.22], [0.92, 0.22], [1.0, 0.22], [0.891, 0.22], [0.603, 0.225], [0.75, 0.297], [0.51, 0.37], [0.23, 0.442], [0.103, 0.515], [0.046, 0.55], [0.68, 0.55], [0.778, 0.55], [0.35, 0.55], [0.158, 0.55], [0.071, 0.55], [0.032, 0.55], [0.014, 0.55], [0.006, 0.55], [0.003, 0.55], [0.001, 0.55], [0.001, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.55], [0.0, 0.686], [0.0, 0.851], [0.0, 1.0], [0.0, 1.0], [0.332, 1.0], [0.317, 1.0], [0.335, 1.0], [0.36, 1.0], [0.463, 0.872], [0.46, 0.74], [0.387, 0.608], [0.7, 0.55], [0.618, 0.55], [0.426, 0.55], [0.624, 0.55], [0.608, 0.839], [0.387, 0.9], [0.393, 0.9], [0.393, 0.9], [0.429, 0.9], [0.329, 0.9], [0.148, 0.9]]], [2854, [[0.032, 1.0], [0.062, 1.0], [0.464, 1.0], [0.417, 1.0], [0.433, 1.0], [0.435, 1.0], [0.39, 1.0], [0.234, 1.0], [0.105, 1.0], [0.047, 1.0], [0.021, 1.0], [0.271, 1.0], [0.448, 1.0], [0.373, 1.0], [0.309, 1.0], [0.22, 0.826], [0.099, 0.562], [0.045, 0.298], [0.02, 0.22], [0.009, 0.22], [0.004, 0.22], [0.002, 0.22], [0.22, 0.22], [0.28, 0.22], [0.47, 0.309], [0.211, 0.399], [0.095, 0.49], [0.043, 0.55], [0.019, 0.55], [0.614, 0.55], [0.675, 0.55], [0.771, 0.589], [0.347, 0.719], [0.156, 0.849], [0.07, 0.9], [0.835, 0.9], [0.681, 0.9], [0.306, 0.9], [0.4, 0.9], [0.43, 0.9], [0.194, 0.9], [0.087, 0.9], [0.039, 0.9], [0.018, 0.9], [0.008, 0.715], [0.004, 0.146], [0.002, 0.12], [0.755, 0.12], [0.34, 0.12], [0.153, 0.12], [0.069, 0.12], [0.031, 0.12], [0.234, 0.178], [0.445, 0.28], [0.2, 0.381], [0.09, 0.482], [0.041, 0.55], [0.018, 0.55], [0.571, 0.55], [0.481, 0.55], [0.388, 0.55], [0.175, 0.55]]]]};
const mulutDi = (kunci, s) => { const grup = TRACK_MULUT[kunci]; if (!grup) return null;
  const f = Math.round(s * 30);
  for (const [mulai, arr] of grup) if (f >= mulai && f < mulai + arr.length) return arr[f - mulai];
  return null; };

export function bangun(E) {
  const { THREE } = E;
  const acak = E.acak;
  const pilih = (a) => a[Math.floor(acak() * a.length)];
  E.lantai(); // wajib mesin; pantulannya dimatikan lewat tahap, lantai papan di atasnya

  // ---------- tokoh ----------
  const galih = E.karakter({ rambut: 'pendek', warnaRambut: '#171210', ikatKepala: true, kancing: true, baju: '#f7f3ea', kulit: '#b97a4e', celana: '#27377a', sepatu: '#2b2730', tinggi: 2.0 });
  const lastri = E.karakter({ rambut: 'hijab', kerudung: '#2a7a8c', baju: '#6a5a9c', celemek: '#f4efe2', kulit: '#c4834f', tinggi: 1.55 });
  lastri.grup.children[1].visible = false;

  // ---------- bahan kayu ----------
  const papanWarna = ['#5e4030', '#654632', '#54382a', '#6a4a34', '#5a3e2c'];
  const kayuMatte = (c) => E.std({ color: c, roughness: 1 });
  const kayuTua = E.std({ color: '#453022', roughness: 1 }), kayuMeja = E.std({ color: '#74522f', roughness: 1 }), kayuMeja2 = E.std({ color: '#66482a', roughness: 1 }); // matte: tepi tipis kayu berbump berkilau jadi deretan titik putih di shot lebar

  // ---------- lantai papan kayu (pas di bawah bangunan, tidak meluber) ----------
  for (let i = 0; i < 11; i++) {
    const z = 0.72 - i * 0.34;
    E.box(null, 4.55, 0.06, 0.32, kayuMatte(pilih(['#6a452a', '#5f3d24', '#714a2c'])), 0, -0.03, z, 0.005);
  }
  // ambang depan: papan penyambung lantai ke paving jalan
  E.box(null, 4.55, 0.09, 0.14, kayuTua, 0, -0.015, 0.93, 0.01);

  // ---------- dinding belakang papan kayu (kanan), bukaan hujan (kiri) ----------
  const dinding = E.grup(null, 0, 0, -2.65);
  for (let i = 0; i < 13; i++) {
    const x = -0.42 + i * 0.21;
    E.box(dinding, 0.2, 3.1, 0.07, kayuMatte(papanWarna[i % papanWarna.length]), x, 1.55, 0, 0.006);
  }
  // balok horizontal dinding
  E.box(dinding, 2.85, 0.12, 0.1, kayuTua, 0.85, 2.62, 0.03, 0.01);
  E.box(dinding, 2.85, 0.1, 0.1, kayuTua, 0.85, 0.55, 0.03, 0.01);
  // dinding samping kanan
  const samping = E.grup(null, 2.05, 0, -1.5); samping.rotation.y = -Math.PI / 2 + 0.12;
  for (let i = 0; i < 11; i++) E.box(samping, 0.2, 3.1, 0.07, kayuMatte(papanWarna[(i + 2) % papanWarna.length]), -1.05 + i * 0.21, 1.55, 0, 0.006);

  // tiang kayu penyangga atap
  for (const [x, z] of [[-0.52, -2.5], [1.78, -2.5], [-1.55, -0.7]]) {
    E.box(null, 0.13, 2.85, 0.13, kayuTua, x, 1.42, z, 0.01);
    E.box(null, 0.5, 0.09, 0.09, kayuTua, x + 0.18, 2.62, z, 0.01).rotation.z = 0.6;
  }

  // ---------- atap: langit-langit seng miring + balok kasau ----------
  const atap = E.grup(null, 0.1, 2.84, -1.35); atap.rotation.x = 0.2;
  const seng = E.std({ color: '#8a6a52', roughness: 0.9, metalness: 0.05 });
  const seng2 = E.std({ color: '#9c7c60', roughness: 0.9, metalness: 0.05 });
  E.box(atap, 4.6, 0.05, 2.9, seng, 0, 0, 0, 0);
  for (let i = 0; i < 34; i++) {
    const c = E.cyl(atap, 0.035, 2.92, i % 5 === 2 ? seng2 : seng, -2.18 + i * 0.132, -0.045, 0, 8);
    c.rotation.x = Math.PI / 2;
  }
  for (const x of [-1.7, -0.85, 0, 0.85, 1.7]) E.box(atap, 0.09, 0.11, 2.9, kayuTua, x, -0.1, 0, 0.01);
  // balok melintang depan
  E.box(null, 4.4, 0.13, 0.13, kayuTua, 0.1, 2.86, -0.55, 0.01);

  // ---------- lingkungan kampung: denah pojok perempatan ----------
  // Warkop di pojok timur-laut perempatan: muka (meja+ bangku) menghadap
  // jalan utama yang melintas di depan (sumbu x, z 1,63..4,23), gang
  // melintas di sisi kiri (sumbu z, x -5,3..-3,1) menerus ke latar.
  // Rumah seberang gang (barat, menghadap gang), di samping kanan warkop
  // dan baris belakang (menghadap jalan, halaman/pagar sendiri), serta
  // seberang jalan utama (selatan, menghadap utara). Semua lebih redup
  // dari warkop: warkop tetap paling terang, pahlawan frame.
  const luar = E.grup(null, 0, 0, 0);
  const genteng = E.cat('#5e3a30', 0.75), sengTua = E.std({ color: '#4c4a48', roughness: 0.5, metalness: 0.45 });
  const daunGelap = E.cat('#263c2c', 0.95), daunGelap2 = E.cat('#2f4a34', 0.95);

  // tanah dasar kampung + halaman: bukan paving di semua sisi
  const tanah = (x, z, w, d, warna, y = 0.004) => {
    const p = E.add(luar, new THREE.PlaneGeometry(w, d), E.cat(warna, 1), x, y, z, false);
    p.rotation.x = -Math.PI / 2; return p;
  };
  tanah(0, -2.5, 34, 27, '#3b3633');                       // tanah basah dasar
  tanah(0.2, -4.9, 8.6, 4.4, '#37452f', 0.006);            // halaman belakang warkop
  tanah(5.6, -0.6, 5.4, 3.6, '#3a4630', 0.006);            // halaman rumah kanan
  tanah(-7.6, -4.6, 4.6, 13.5, '#36442f', 0.006);          // halaman seberang gang
  tanah(1.0, -7.6, 13, 2.2, '#3d4430', 0.006);             // halaman baris belakang
  tanah(0, 6.1, 24, 3.4, '#39452f', 0.006);                // halaman seberang jalan
  tanah(2.95, -1.6, 1.5, 3.8, '#453a2e', 0.007);           // gang samping warkop (peti/gas)

  // ---------- jalan utama di depan warkop + bahu + selokan ----------
  const aspal = E.std({ color: '#403b48', roughness: 0.45, metalness: 0.1 });
  const jalanUtama = E.add(luar, new THREE.PlaneGeometry(34, 2.6), aspal, 0, 0.01, 2.93, false);
  jalanUtama.rotation.x = -Math.PI / 2;
  // bahu/trotoar sempit di depan warkop dan rumah kanan
  E.box(luar, 19, 0.07, 0.52, E.cat('#6a6058', 0.9), 0.5, 0.035, 1.2, 0.01);
  E.box(luar, 19, 0.07, 0.5, E.cat('#655c54', 0.9), 0.5, 0.035, 4.48, 0.01); // trotoar seberang
  // selokan di kedua tepi jalan utama
  for (const z of [1.55, 4.31]) E.box(luar, 19, 0.025, 0.17, E.std({ color: '#2a3246', roughness: 0.18, metalness: 0.35 }), 0.5, 0.012, z, 0);
  // garis tepi jalan putus-putus kusam
  for (let x = -8.5; x < 9.5; x += 1.35) {
    E.box(luar, 0.45, 0.012, 0.05, E.cat('#8f887c', 0.85), x, 0.016, 1.82, 0);
    E.box(luar, 0.45, 0.012, 0.05, E.cat('#857e72', 0.85), x + 0.65, 0.016, 4.04, 0);
  }
  // ---------- gang di sisi kiri warkop, menerus ke latar ----------
  const gang = E.add(luar, new THREE.PlaneGeometry(2.2, 17.5), aspal, -4.2, 0.01, -5.4, false);
  gang.rotation.x = -Math.PI / 2;
  for (const x of [-3.02, -5.38]) E.box(luar, 0.15, 0.07, 17, E.cat('#655c54', 0.9), x, 0.035, -5.6, 0.01);
  E.box(luar, 0.16, 0.025, 17, E.std({ color: '#2a3246', roughness: 0.18, metalness: 0.35 }), -2.88, 0.012, -5.6, 0); // selokan gang
  for (let z = -0.5; z > -13; z -= 1.35) E.box(luar, 0.05, 0.012, 0.45, E.cat('#857e72', 0.85), -3.32, 0.016, z, 0);

  const jendelaRumah = (g, x, y, z, nyala) => {
    E.box(g, 0.46, 0.6, 0.05, kayuMatte('#4a3421'), x, y, z, 0.01);
    E.box(g, 0.38, 0.52, 0.06, nyala ? E.neon('#ffb860', 0.85, 0.4) : E.std({ color: '#1c2740', roughness: 0.15, metalness: 0.5 }), x, y, z, 0.005);
    E.box(g, 0.035, 0.52, 0.07, kayuMatte('#4a3421'), x, y, z, 0.003);
    E.box(g, 0.38, 0.035, 0.07, kayuMatte('#4a3421'), x, y, z, 0.003);
    if (nyala) E.halo(g, '#ffab50', 0.85, x, y, z + 0.18, 0.16, 0.7);
  };

  // rumah warga: badan papan/bata, atap miring dua bidang + segitiga gable,
  // pintu + teras kecil, jendela sebagian menyala, pagar depan halaman
  const rumah = (x, z, w, h, rot, warna, atapMat, nyalaKiri = true) => {
    const g = E.grup(luar, x, 0, z); g.rotation.y = rot;
    const d = 1.7;
    E.box(g, w, h, d, E.cat(warna, 0.9), 0, h / 2, 0, 0.02);
    for (let y = 0.35; y < h - 0.15; y += 0.34) E.box(g, w + 0.015, 0.025, d + 0.015, E.cat('#000000', 1), 0, y, 0, 0).material = E.std({ color: warna, roughness: 0.95 });
    const rh = 0.62 + w * 0.1;
    for (const s of [-1, 1]) {
      const bidang = E.box(g, w + 0.55, 0.07, d / 2 + 0.55, atapMat, 0, h + rh / 2, s * (d / 4 + 0.1), 0.01);
      bidang.rotation.x = -s * Math.atan2(rh, d / 2 + 0.35);
    }
    E.box(g, w + 0.6, 0.09, 0.14, atapMat, 0, h + rh + 0.02, 0, 0.02); // bubungan
    const segitiga = new THREE.Shape();
    segitiga.moveTo(-w / 2, 0); segitiga.lineTo(w / 2, 0); segitiga.lineTo(0, rh); segitiga.closePath();
    for (const s of [-1, 1]) {
      const gab = E.add(g, new THREE.ExtrudeGeometry(segitiga, { depth: 0.07, bevelEnabled: false }),
        E.cat(warna, 0.9), 0, h - 0.02, s * (d / 2) - (s > 0 ? 0.07 : 0), false);
      gab.castShadow = false;
    }
    const px = w * 0.26;
    E.box(g, 0.56, 1.25, 0.06, kayuMatte('#4a3018'), px, 0.63, d / 2 + 0.02, 0.01);
    E.box(g, 0.46, 1.14, 0.07, kayuMatte('#5f3d20'), px, 0.58, d / 2 + 0.03, 0.008);
    const teras = E.box(g, 1.05, 0.05, 0.62, sengTua, px, 1.48, d / 2 + 0.3, 0.01);
    teras.rotation.x = 0.24;
    for (const s of [-1, 1]) E.box(g, 0.06, 1.42, 0.06, kayuTua, px + s * 0.46, 0.71, d / 2 + 0.52, 0.008);
    E.box(g, 0.8, 0.09, 0.42, E.cat('#5a564e', 0.9), px, 0.045, d / 2 + 0.28, 0.01);
    E.bola(g, 0.032, E.neon('#ffc478', 1.5, 0.5), px - 0.42, 1.32, d / 2 + 0.12);
    E.halo(g, '#ffab50', 0.55, px - 0.42, 1.32, d / 2 + 0.22, 0.22, 0.7);
    jendelaRumah(g, -w * 0.27, h * 0.58, d / 2 + 0.02, nyalaKiri);
    if (w > 2.4) jendelaRumah(g, w * 0.02, h * 0.62, d / 2 + 0.02, nyalaKiri);
    for (let i = 0; i <= 6; i++) E.box(g, 0.075, 0.62, 0.075, E.std({ color: '#4a3826', roughness: 1 }), -w / 2 + 0.15 + i * ((w - 0.3) / 6), 0.31, d / 2 + 0.85, 0.008); // pagar tebal tanpa bump: tepi tipis berkilau jadi deretan titik putih via DOF
    E.box(g, w - 0.2, 0.09, 0.07, E.std({ color: '#4a3826', roughness: 1 }), 0, 0.52, d / 2 + 0.85, 0.005);
    E.box(g, w - 0.2, 0.09, 0.07, E.std({ color: '#4a3826', roughness: 1 }), 0, 0.26, d / 2 + 0.85, 0.005);
    for (let i = 0; i < 4; i++) {
      const s = E.bola(g, 0.24 + acak() * 0.14, i % 2 ? daunGelap : daunGelap2, -w / 2 + 0.3 + acak() * (w - 0.6), 0.2, d / 2 + 0.62);
      s.scale.y = 0.62;
    }
    E.kontak(g, 0, 0.012, 0.3, w + 0.9, d + 1.5);
    return g;
  };
  // seberang gang (barat): menghadap gang/warkop, halaman sendiri
  rumah(-7.3, -3.6, 2.7, 2.35, Math.PI / 2, '#66584a', genteng, true);
  rumah(-7.5, -7.0, 3.0, 2.7, Math.PI / 2, '#59504a', sengTua, false);
  rumah(-7.4, -10.6, 3.1, 3.1, Math.PI / 2, '#6a5c4c', genteng, true);
  // samping kanan warkop: menghadap jalan utama, mundur dengan halaman
  rumah(5.4, -1.7, 2.7, 2.4, 0, '#6e5c4a', genteng, true);
  rumah(8.7, -2.1, 3.0, 2.85, -0.04, '#5c5a52', sengTua, false);
  // baris belakang: terpisah halaman belakang warkop, menghadap jalan
  rumah(1.1, -8.7, 3.3, 3.35, 0.03, '#6a5c4c', genteng, true);
  rumah(6.3, -7.9, 3.0, 3.0, -0.07, '#645448', genteng, false);
  rumah(-2.9, -11.6, 3.2, 3.2, 0.05, '#5e564c', sengTua, true);
  // seberang jalan utama (selatan): menghadap utara ke warkop
  rumah(-6.6, 7.0, 3.0, 2.6, Math.PI, '#66584a', genteng, true);
  rumah(6.9, 7.2, 3.2, 2.9, Math.PI + 0.03, '#5c5a52', genteng, true);
  rumah(10.7, 6.9, 2.8, 2.5, Math.PI, '#6e5c4a', sengTua, false);

  // warung tetangga tutup seberang gang dekat pojok: shutter turun
  const warungTutup = E.grup(luar, -7.05, 0, 0.55); warungTutup.rotation.y = Math.PI / 2;
  E.box(warungTutup, 1.9, 1.9, 1.4, E.cat('#5a5248', 0.9), 0, 0.95, 0, 0.02);
  const atapWT = E.box(warungTutup, 2.25, 0.06, 1.85, sengTua, 0, 2.12, 0.05, 0.01); atapWT.rotation.x = 0.16;
  E.box(warungTutup, 1.5, 1.25, 0.05, E.std({ color: '#4e5a58', roughness: 0.45, metalness: 0.55 }), 0, 0.72, 0.72, 0.005);
  for (let y = 0.18; y < 1.3; y += 0.13) E.box(warungTutup, 1.5, 0.02, 0.055, E.cat('#39423f', 0.7), 0, y, 0.72, 0);
  const papanWT = E.kanvas(384, 96, (g, W, H) => {
    g.fillStyle = '#3d4a44'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#cfd8c2'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 44px Judul, sans-serif'; g.fillText('WARUNG BU RT', W / 2, H / 2);
  });
  E.add(warungTutup, new THREE.PlaneGeometry(1.45, 0.36), E.std({ map: papanWT, roughness: 0.85 }), 0, 1.68, 0.73, false);
  E.kontak(warungTutup, 0, 0.012, 0.2, 2.5, 2.1);

  // pos ronda di tepi jalan utama ujung kanan: tiang, atap limas, bangku
  const ronda = E.grup(luar, 8.35, 0, 0.55); ronda.rotation.y = 0.12;
  for (const [x, z] of [[-0.55, -0.45], [0.55, -0.45], [-0.55, 0.45], [0.55, 0.45]])
    E.box(ronda, 0.09, 1.85, 0.09, kayuTua, x, 0.93, z, 0.01);
  const atapRonda = E.add(ronda, new THREE.ConeGeometry(1.15, 0.62, 4), genteng, 0, 2.16, 0);
  atapRonda.rotation.y = Math.PI / 4; atapRonda.scale.z = 0.82;
  E.box(ronda, 1.25, 0.08, 0.95, kayuMeja2, 0, 0.42, 0, 0.01);
  E.box(ronda, 1.25, 0.5, 0.07, kayuMatte('#6e4a2c'), 0, 0.68, -0.44, 0.01);
  E.bola(ronda, 0.035, E.neon('#ffc478', 1.7, 0.5), 0, 1.68, 0);
  E.halo(ronda, '#ffab50', 0.7, 0, 1.68, 0.1, 0.26, 0.7);
  E.kontak(ronda, 0, 0.012, 0, 1.7, 1.5);

  // ---------- genangan + pantulan di jalan utama dan gang ----------
  const genangan = (gx, gz, r) => {
    const gen = E.add(luar, new THREE.CircleGeometry(r, 22),
      E.std({ color: '#3d4a66', roughness: 0.12, metalness: 0.4, emissive: '#22304e', emissiveIntensity: 0.04 }), gx, 0.02, gz, false);
    gen.rotation.x = -Math.PI / 2; gen.scale.y = 0.55; E.tembus.push(gen);
  };
  const pantulan = (gx, gz, w, l, warna, kuat) => {
    const p = E.add(luar, new THREE.PlaneGeometry(w, l),
      new THREE.MeshBasicMaterial({ color: warna, transparent: true, opacity: kuat, depthWrite: false }), gx, 0.026, gz, false);
    p.rotation.x = -Math.PI / 2; E.tembus.push(p);
  };
  for (let i = 0; i < 10; i++) genangan(-6.5 + acak() * 13, 1.95 + acak() * 2.0, 0.2 + acak() * 0.3);
  for (let i = 0; i < 7; i++) genangan(-4.85 + acak() * 1.3, -0.6 - acak() * 8.5, 0.18 + acak() * 0.26);

  // ---------- tiang listrik di tepi jalan + kabel mengikuti jalan ----------
  const tiangMat = E.cat('#3a3230', 0.8);
  const tiangListrik = (x, z, h, rot = 0) => {
    const g = E.grup(luar, x, 0, z); g.rotation.y = rot;
    E.cyl(g, 0.07, h, tiangMat, 0, h / 2, 0, 9);
    for (const y of [h - 0.18, h - 0.58]) {
      E.box(g, 1.15, 0.07, 0.07, tiangMat, 0, y, 0, 0.01);
      for (const a of [-0.48, -0.16, 0.16, 0.48]) E.cyl(g, 0.032, 0.11, E.cat('#cfd4da', 0.4), a, y + 0.09, 0, 8);
    }
    E.box(g, 0.34, 0.5, 0.26, E.cat('#555a60', 0.6), 0.14, h - 1.35, 0.08, 0.03);
    E.kontak(g, 0, 0.012, 0, 0.7, 0.7);
    return [x, h - 0.18, z];
  };
  tiangListrik(-2.92, 1.18, 5.3);              // pojok perempatan
  tiangListrik(6.9, 1.18, 5.6);                // tepi jalan utama kanan
  tiangListrik(-5.62, -5.6, 5.5, Math.PI / 2); // tepi gang
  tiangListrik(-12.5, 1.18, 5.6);              // jalan utama kiri jauh
  const kabel = (a, b, turun) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - turun, (a[2] + b[2]) / 2];
    E.add(luar, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
      ...[a, m, b].map((p) => new THREE.Vector3(...p))), 36, 0.013, 4), E.cat('#141118', 0.9), 0, 0, 0, false);
  };
  kabel([-2.92, 5.12, 1.18], [6.9, 5.42, 1.18], 0.75);   // sepanjang jalan utama
  kabel([-2.92, 4.72, 1.18], [6.9, 5.02, 1.18], 0.85);
  kabel([-2.92, 5.12, 1.18], [-12.5, 5.42, 1.18], 0.8);
  kabel([-2.92, 5.12, 1.18], [-5.62, 5.32, -5.6], 0.7);  // belok mengikuti gang
  kabel([-2.92, 4.72, 1.18], [-5.62, 4.92, -5.6], 0.8);
  kabel([-5.62, 5.32, -5.6], [-6.6, 3.4, -7.0], 0.3);    // servis rumah seberang gang
  kabel([6.9, 5.02, 1.18], [5.6, 3.3, -1.4], 0.3);       // servis rumah kanan
  kabel([-2.92, 4.72, 1.18], [-2.05, 2.95, -0.9], 0.18); // kabel servis ke warkop
  // antena di atap rumah baris belakang
  E.cyl(luar, 0.02, 1.15, tiangMat, 0.1, 4.55, -8.7, 6);
  for (const y of [4.82, 5.05]) E.box(luar, 0.75, 0.03, 0.03, tiangMat, 0.1, y, -8.7, 0);
  // lampu jalan di pojok perempatan, lengan ke atas jalan
  const lampuJalan = E.grup(luar, -2.78, 0, 1.32);
  E.cyl(lampuJalan, 0.055, 3.55, tiangMat, 0, 1.78, 0, 9);
  const lengan = E.box(lampuJalan, 0.06, 0.06, 0.9, tiangMat, 0, 3.52, 0.42, 0.01); lengan.rotation.x = -0.1;
  E.bola(lampuJalan, 0.075, E.neon('#ffd090', 2.4, 0.55), 0, 3.46, 0.84);
  E.halo(lampuJalan, '#ffb860', 1.35, 0, 3.46, 0.96, 0.4, 0.8);
  E.lampu(lampuJalan, '#ffb060', 1.35, 0, 3.3, 1.0, 6.5);
  E.kontak(lampuJalan, 0, 0.012, 0, 0.65, 0.65);
  // lampu jalan kedua di tepi gang
  const lampuGang = E.grup(luar, -5.5, 0, -2.2);
  E.cyl(lampuGang, 0.05, 3.3, tiangMat, 0, 1.65, 0, 9);
  E.box(lampuGang, 0.8, 0.06, 0.06, tiangMat, 0.36, 3.28, 0, 0.01);
  E.bola(lampuGang, 0.07, E.neon('#ffd090', 2.2, 0.55), 0.74, 3.22, 0);
  E.halo(lampuGang, '#ffb860', 1.15, 0.74, 3.22, 0.1, 0.36, 0.8);
  E.lampu(lampuGang, '#ffb060', 1.0, 0.74, 3.05, 0.2, 6);
  E.kontak(lampuGang, 0, 0.012, 0, 0.6, 0.6);

  // ---------- pohon di halaman tetangga + pisang + semak ----------
  const pohon = (x, z, tinggi, lebar) => {
    const g = E.grup(luar, x, 0, z);
    const batang = E.cyl(g, 0.11, tinggi, kayuMatte('#46301f'), 0, tinggi / 2, 0, 9);
    batang.rotation.z = (acak() - 0.5) * 0.09;
    for (let i = 0; i < 8; i++) {
      const s = E.bola(g, lebar * (0.42 + acak() * 0.3), i % 2 ? daunGelap : daunGelap2,
        (acak() - 0.5) * lebar * 1.25, tinggi + (acak() - 0.3) * lebar * 0.75, (acak() - 0.5) * lebar * 0.8);
      s.scale.y = 0.72;
    }
    E.kontak(g, 0, 0.012, 0, lebar * 1.7, lebar * 1.2);
  };
  pohon(-1.9, -5.1, 3.2, 1.55);   // halaman belakang warkop
  pohon(3.9, -2.7, 2.6, 1.1);   // halaman rumah kanan
  pohon(-6.15, -5.5, 3.1, 1.45);  // halaman seberang gang
  pohon(7.6, -5.6, 3.4, 1.6);
  pohon(-6.0, -9.4, 3.0, 1.4);
  const pisang = (x, z, skala = 1) => {
    const g = E.grup(luar, x, 0, z); g.scale.setScalar(skala);
    const batang = E.cyl(g, 0.075, 1.9, E.cat('#4a6a42', 0.8), 0, 0.95, 0, 9);
    batang.rotation.z = 0.07;
    for (let i = 0; i < 7; i++) {
      const daun = E.bola(g, 0.62, i % 2 ? daunGelap2 : E.cat('#38603c', 0.9), 0, 1.95, 0);
      daun.scale.set(1.5, 0.16, 0.42);
      daun.position.x = Math.cos(i / 7 * Math.PI * 2) * 0.52;
      daun.position.z = Math.sin(i / 7 * Math.PI * 2) * 0.52;
      daun.position.y = 2.0 + (i % 3) * 0.09;
      daun.rotation.y = -i / 7 * Math.PI * 2;
      daun.rotation.z = -0.42;
    }
    E.kontak(g, 0, 0.012, 0, 1.5, 1.1);
  };
  pisang(2.3, -4.5, 1.15); pisang(-6.2, -2.35, 1.05); pisang(7.35, -0.5, 1.0); pisang(-6.3, -8.8, 0.95);
  for (const [x, z] of [[-2.52, -2.35], [3.35, 0.55], [6.85, 0.6], [-5.85, -1.15]]) {
    const s = E.bola(luar, 0.32 + acak() * 0.15, daunGelap, x, 0.22, z);
    s.scale.y = 0.65;
  }
  // jemuran di halaman belakang warkop
  kabel([-1.75, 2.25, -5.0], [0.75, 2.4, -5.7], 0.14);
  for (let i = 0; i < 3; i++) {
    const t = 0.25 + i * 0.24;
    const kain = E.box(luar, 0.42, 0.55, 0.02, E.cat(pilih(['#7a8aa8', '#a87a6a', '#6a8a7a']), 0.95),
      -1.75 + t * 2.5, 2.12 - Math.sin(t * Math.PI) * 0.12 + t * 0.15, -5.0 - t * 0.7, 0.005);
    kain.rotation.y = 0.27;
  }

  // ---------- motor parkir utuh di bahu jalan depan warkop ----------
  const motor = E.grup(luar, 3.05, 0.07, 1.3); motor.rotation.y = 0.07; motor.scale.setScalar(1.08);
  const banMat = E.cat('#17161a', 0.85), bodiMotor = E.std({ color: '#5a3038', roughness: 0.35, metalness: 0.4 });
  for (const x of [-0.52, 0.52]) {
    const roda = E.add(motor, new THREE.TorusGeometry(0.21, 0.065, 10, 24), banMat, x, 0.27, 0);
    E.cyl(motor, 0.07, 0.07, E.cat('#8a8e96', 0.4), x, 0.27, 0, 12).rotation.x = Math.PI / 2;
  }
  E.box(motor, 0.95, 0.3, 0.3, bodiMotor, -0.02, 0.52, 0, 0.11);
  E.box(motor, 0.62, 0.13, 0.27, E.cat('#241e20', 0.7), -0.3, 0.74, 0, 0.05);
  const tameng = E.box(motor, 0.16, 0.62, 0.36, bodiMotor, 0.52, 0.72, 0, 0.06); tameng.rotation.z = -0.28;
  E.cyl(motor, 0.075, 0.06, E.std({ color: '#c8ccd2', roughness: 0.2, metalness: 0.7 }), 0.63, 0.88, 0, 14).rotation.z = Math.PI / 2 - 0.28;
  E.box(motor, 0.05, 0.05, 0.52, E.cat('#2c282c', 0.6), 0.44, 1.04, 0, 0.02);
  for (const s of [-1, 1]) {
    E.cyl(motor, 0.016, 0.24, E.cat('#2c282c', 0.6), 0.44, 1.16, s * 0.27, 6);
    E.box(motor, 0.03, 0.13, 0.17, E.std({ color: '#aeb8c4', roughness: 0.12, metalness: 0.8 }), 0.44, 1.3, s * 0.3, 0.02);
  }
  const standar = E.cyl(motor, 0.02, 0.42, E.cat('#3a363a', 0.6), -0.12, 0.2, 0.2, 6);
  standar.rotation.x = 0.5;
  motor.rotation.z = 0.045;
  E.kontak(motor, 0, 0.012, 0, 1.7, 0.8);
  // peti kayu + tabung gas di gang samping kanan warkop
  for (const [x, z, y] of [[2.62, -1.55, 0.21], [2.62, -1.55, 0.63], [2.64, -1.08, 0.21]])
    E.box(luar, 0.44, 0.4, 0.44, kayuMatte('#7a5636'), x, y, z, 0.015);
  for (const x of [2.56, 2.82]) {
    E.cyl(luar, 0.13, 0.42, E.std({ color: '#2e6a8a', roughness: 0.4, metalness: 0.45 }), x, 0.21, -0.55, 16);
    E.cyl(luar, 0.05, 0.09, E.cat('#8a8e96', 0.4), x, 0.46, -0.55, 10);
  }

  // bulan tipis + kabut latar
  const bulan = E.add(luar, new THREE.CircleGeometry(0.55, 28),
    new THREE.MeshBasicMaterial({ color: '#d9e4f4', transparent: true, opacity: 0.55, fog: false }), -8.5, 9.6, -24, false);
  E.tembus.push(bulan);
  E.halo(luar, '#b9cbe8', 3.0, -8.5, 9.6, -23.5, 0.14, 0.5);
  for (const [x, y, z, w] of [[-4.2, 1.15, -11.5, 7], [3.2, 0.9, -12.5, 8], [0, 2.4, -15, 11]]) {
    const kab = E.add(luar, new THREE.PlaneGeometry(w, 1.5),
      new THREE.MeshBasicMaterial({ color: '#8fa4c8', transparent: true, opacity: 0.13, depthWrite: false }), x, y, z, false);
    E.tembus.push(kab);
  }

  // garis hujan di seluruh lingkungan, tidak menembus atap warkop
  const hujanM = new THREE.MeshBasicMaterial({ color: '#a8c4ee', transparent: true, opacity: 0.30, depthWrite: false, fog: false });
  const grupHujan = E.grup(luar, 0, 0, 0);
  const butirHujan = [];
  let hujanDibuat = 0;
  for (let i = 0; i < 520 && hujanDibuat < 300; i++) {
    const x = -8.2 + acak() * 16.4, z = 4.4 - acak() * 15.5;
    if (x > -2.7 && x < 2.7 && z > -3.0 && z < 2.6) continue;
    const y0 = acak() * 3.4;
    const r = E.add(grupHujan, new THREE.PlaneGeometry(0.005, 0.16 + acak() * 0.15), hujanM,
      x, 0.25 + y0, z, false);
    r.rotation.z = 0.16; E.tembus.push(r); butirHujan.push({ r, y0 }); hujanDibuat++;
  }
  E.lampu(null, '#4a6a9a', 1.1, -1.7, 1.9, -2.4, 5); // cahaya dingin dari bukaan

  // ---------- rak + toples/kaleng di dinding belakang ----------
  const rak = E.grup(null, 0, 0, -2.52);
  for (const y of [1.62, 2.02]) {
    E.box(rak, 1.15, 0.045, 0.24, kayuTua, 1.02, y, 0, 0.008);
    for (let i = 0; i < 7; i++) {
      const h = 0.13 + acak() * 0.07;
      const c = pilih(['#a85a44', '#c8a05a', '#5a7a8a', '#6a8a5e', '#cfc4ae', '#b87a4e']);
      E.cyl(rak, 0.05, h, E.std({ color: c, roughness: 0.45 }), 0.56 + i * 0.155, y + 0.025 + h / 2, 0, 14);
      E.cyl(rak, 0.057, 0.022, E.cat('#8a7a62', 0.4), 0.56 + i * 0.155, y + 0.035 + h, 0, 14);
      E.box(rak, 0.055, h * 0.42, 0.012, E.cat('#efe6d2', 0.6), 0.56 + i * 0.155, y + 0.025 + h / 2, 0.052, 0.003);
    }
  }
  // toples kaca isi gorengan/kerupuk di rak bawah
  const kaca = E.std({ color: '#d8e4ea', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.25 });
  for (const x of [0.62, 0.92, 1.22]) {
    for (let i = 0; i < 15; i++) E.bola(rak, 0.027, E.cat('#5f3a18', 0.7), x + (acak() - 0.5) * 0.11, 1.30 + acak() * 0.12, (acak() - 0.5) * 0.09);
    E.tembus.push(E.cyl(rak, 0.105, 0.24, kaca, x, 1.39, 0));
    E.cyl(rak, 0.11, 0.035, E.std({ color: '#a83c2c', roughness: 0.35, metalness: 0.3 }), x, 1.525, 0);
  }
  E.box(rak, 1.15, 0.045, 0.24, kayuTua, 1.02, 1.25, 0, 0.008);

  // ---------- rentengan sachet warna-warni ----------
  const sachetWarna = ['#c84a34', '#e8b83a', '#4a8a5a', '#3a6a9a', '#d87a3a', '#a83a5a', '#e8e0c8'];
  const rentengan = (x, yAtas, n) => {
    const g = E.grup(null, x, yAtas, -2.54);
    E.cyl(g, 0.004, n * 0.115, E.cat('#2a2018', 0.9), 0, -n * 0.0575, 0, 5);
    for (let i = 0; i < n; i++) {
      const c = sachetWarna[Math.floor(acak() * sachetWarna.length)];
      const s = E.box(g, 0.085, 0.105, 0.012, E.std({ color: c, roughness: 0.6 }), 0, -0.06 - i * 0.115, 0, 0.004);
      s.rotation.z = (acak() - 0.5) * 0.07;
      E.box(g, 0.06, 0.03, 0.014, E.cat('#f2ead8', 0.6), 0, -0.045 - i * 0.115, 0.001, 0.002);
    }
    return g;
  };
  rentengan(-0.18, 2.38, 6); rentengan(-0.02, 2.38, 7); rentengan(0.14, 2.38, 6);
  rentengan(1.68, 2.38, 7); rentengan(1.84, 2.38, 6);

  // ---------- poster kecil di dinding ----------
  const poster = (x, y, warna) => {
    const t = E.kanvas(128, 170, (g, W, H) => {
      g.fillStyle = '#e8dcc2'; g.fillRect(0, 0, W, H);
      g.fillStyle = warna; g.fillRect(10, 10, W - 20, H - 52);
      g.fillStyle = 'rgba(255,240,210,.85)';
      g.beginPath(); g.moveTo(10, H - 42); g.lineTo(W * 0.42, 52); g.lineTo(W * 0.66, H - 42); g.closePath(); g.fill();
      g.beginPath(); g.arc(W * 0.74, 42, 13, 0, 7); g.fill();
      g.fillStyle = '#5a4632'; g.fillRect(22, H - 30, W - 44, 7); g.fillRect(36, H - 17, W - 72, 5);
    });
    return E.add(null, new THREE.PlaneGeometry(0.24, 0.32), E.std({ map: t, roughness: 0.85 }), x, y, -2.58, false);
  };
  // poster diganti foto dinding bapaknya Pak Darman (di bawah)

  // papan nama kecil kusam, tidak dominan
  const papanT = E.kanvas(512, 128, (g, W, H) => {
    g.fillStyle = '#4a3421'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#c8a878'; g.lineWidth = 5; g.strokeRect(9, 9, W - 18, H - 18);
    g.fillStyle = '#f0dcb2'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 58px Judul, sans-serif'; g.fillText('WARKOP SARI', W / 2, H / 2 + 2);
  });
  E.add(null, new THREE.PlaneGeometry(0.78, 0.195),
    E.std({ map: papanT, roughness: 0.8, emissive: '#ffffff', emissiveMap: papanT, emissiveIntensity: 0.05 }), 0.86, 2.44, -2.57, false);

  // ---------- meja panjang kayu (bentuk utama referensi 9) ----------
  const meja = E.grup(null, 0, 0, -0.58);
  for (let i = 0; i < 4; i++) E.box(meja, 2.9, 0.055, 0.21, i % 2 ? kayuMeja : kayuMeja2, 0, 0.845, -0.33 + i * 0.22, 0.008);
  E.box(meja, 2.9, 0.09, 0.06, kayuTua, 0, 0.775, 0.42, 0.008);
  for (const x of [-1.32, -0.45, 0.45, 1.32]) for (const z of [-0.34, 0.34])
    E.box(meja, 0.09, 0.82, 0.09, kayuTua, x, 0.41, z, 0.01);
  E.box(meja, 2.75, 0.07, 0.05, kayuTua, 0, 0.18, 0.34, 0.008);
  E.kontak(meja, 0, 0.015, 0, 3.1, 1.15);
  // bangku panjang depan + belakang meja
  for (const z of [0.30, -2.08]) {
    const yBangku = z > 0 ? 0.34 : 0.46; // bangku pelanggan setinggi pantat kartu duduk
    E.box(null, 2.5, 0.06, 0.3, kayuMeja2, 0, yBangku, z, 0.008);
    for (const x of [-1.1, 0, 1.1]) E.box(null, 0.08, yBangku - 0.02, 0.24, kayuTua, x, (yBangku - 0.02) / 2, z, 0.01);
    E.kontak(null, 0, 0.015, z, 2.7, 0.55);
  }

  // peti kayu + karung di bawah meja
  for (const [x, z] of [[-0.38, -1.05], [0.82, -1.1]]) {
    E.box(null, 0.72, 0.5, 0.42, kayuMatte('#7a5230'), x, 0.25, z, 0.01);
    for (const y of [0.1, 0.25, 0.4]) E.box(null, 0.74, 0.05, 0.44, kayuTua, x, y, z, 0.005);
  }

  // ---------- di atas meja: gelas kopi + sendok, piring gorengan, ketel ----------
  const gelasKopi = (x, z, skala = 1) => {
    const g = E.grup(null, x, 0.875, z); g.scale.setScalar(skala);
    E.cyl(g, 0.085, 0.014, E.cat('#d8cfc0', 0.35), 0, 0.008, 0, 20); // alas
    E.tembus.push(E.cyl(g, 0.052, 0.115, E.std({ color: '#a86a34', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.45, emissive: '#3a1e08', emissiveIntensity: 0.4 }), 0, 0.07, 0, 20));
    E.cyl(g, 0.046, 0.012, E.std({ color: '#241106', roughness: 0.08 }), 0, 0.126, 0, 20);
    return g;
  };
  const gelas = gelasKopi(0.22, -0.42, 1.15);
  // sendok miring di gelas, bukti yang bergetar
  const sendok = E.grup(gelas, 0.015, 0.12, 0); sendok.rotation.z = -0.5;
  E.cyl(sendok, 0.006, 0.17, E.std({ color: '#c8ccd4', roughness: 0.2, metalness: 0.85 }), 0, 0.07, 0, 8);
  const sendokKepala = E.bola(sendok, 0.02, E.std({ color: '#c8ccd4', roughness: 0.2, metalness: 0.85 }), 0, 0.165, 0);
  sendokKepala.scale.set(1, 1.35, 0.4);
  gelasKopi(-1.28, -0.62, 1.0);
  gelasKopi(1.32, -0.62, 1.0);
  // uap kopi
  for (const [x, z] of [[0.22, -0.42], [-1.28, -0.62]]) {
    const u = E.halo(null, '#ffe8d0', 0.34, x, 1.14, z, 0.14, 0.6);
    u.scale.set(0.2, 0.42, 1);
  }
  // piring gorengan
  const piring = E.grup(null, -0.62, 0.875, -0.42);
  E.cyl(piring, 0.17, 0.022, E.cat('#e2d8c8', 0.35), 0, 0.012, 0, 24);
  for (let i = 0; i < 8; i++) {
    const b = E.bola(piring, 0.045, E.cat(pilih(['#c8863a', '#b8742e', '#d89a4a']), 0.6),
      (acak() - 0.5) * 0.2, 0.045 + acak() * 0.035, (acak() - 0.5) * 0.2);
    b.scale.y = 0.72;
  }
  // ketel di ujung meja
  const ketel = E.grup(null, -1.22, 0.875, -0.78);
  E.cyl(ketel, 0.11, 0.2, E.std({ color: '#9aa0a8', roughness: 0.3, metalness: 0.8 }), 0, 0.1, 0, 20);
  E.cyl(ketel, 0.07, 0.035, E.std({ color: '#7a8088', roughness: 0.3, metalness: 0.8 }), 0, 0.215, 0, 16);
  const corong = E.cyl(ketel, 0.022, 0.16, E.std({ color: '#9aa0a8', roughness: 0.3, metalness: 0.8 }), 0.13, 0.13, 0, 10);
  corong.rotation.z = -0.8;

  // ---------- bohlam gantung hangat berderet ala referensi 9 ----------
  const bohlam = [];
  const gantung = (x, y, z, r = 0.045) => {
    const g = E.grup(null, x, y, z);
    E.cyl(g, 0.005, 0.5, E.cat('#1c1610', 0.9), 0, 0.28, 0, 6);
    E.cyl(g, 0.028, 0.05, E.cat('#3a2c1c', 0.6), 0, 0.045, 0, 10);
    E.bola(g, r, E.neon('#ffc478', 0.85, 0.5), 0, -0.03, 0);
    E.halo(g, '#ffab50', 0.4, 0, -0.03, 0.04, 0.22, 0.85);
    bohlam.push(g); return g;
  };
  gantung(-1.18, 2.32, -1.7); gantung(0.52, 2.42, -2.0); gantung(1.42, 2.36, -1.85);
  // lampu gantung kap tengah atas
  const kap = E.grup(null, -0.28, 2.62, -0.95);
  E.cyl(kap, 0.005, 0.42, E.cat('#1c1610', 0.9), 0, 0.24, 0, 6);
  const kapMesh = E.add(kap, new THREE.CylinderGeometry(0.045, 0.17, 0.15, 20, 1, true),
    E.std({ color: '#4a3a2a', roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide }), 0, 0, 0);
  E.bola(kap, 0.05, E.neon('#ffd090', 3.6, 0.5), 0, -0.06, 0);
  E.halo(kap, '#ffb860', 0.6, 0, -0.08, 0.05, 0.42, 0.85);
  // rentengan lampu kecil di balok depan
  for (let i = 0; i < 9; i++) {
    const x = -1.7 + i * 0.43, y = 2.52 - Math.sin(i / 8 * Math.PI) * 0.09;
    E.bola(null, 0.026, E.neon('#ffcf8a', 0.55, 0.5), x, y, -0.3);
    E.halo(null, '#ffab50', 0.2, x, y, -0.26, 0.14, 0.85);
  }
  // SATU kolam cahaya praktis dominan: lampu kap. Lainnya sisa redup.
  E.lampu(null, '#ffb060', 5.4, -0.28, 2.35, -0.8, 5.6);
  E.lampu(null, '#ffab50', 0.45, 0.9, 2.1, -1.7, 4);
  E.lampu(null, '#ffc078', 0.3, -1.15, 2.05, -1.5, 3.5);
  E.lampu(null, '#ff9a50', 0.35, 0.2, 0.75, 1.6, 4); // sisa isi bawah meja

// ---------- tokoh tambahan episode ----------
  const rian = E.karakter({ rambut: 'keriting', warnaRambut: '#241a16', baju: '#3a6a8a', kulit: '#a86a42', celana: '#3a3a42', sepatu: '#22202a', tinggi: 1.85 });
  const darman = E.karakter({ rambut: 'botak', warnaRambut: '#8a8580', kumis: '#6a6560', baju: '#6a5a42', motif: 'kotak', kulit: '#9a6240', celana: '#4a4238', sepatu: '#2b2730', tinggi: 1.75, gelas: true });
  const sosok = E.karakter({ rambut: 'botak', warnaRambut: '#9a958e', kumis: '#7a756e', baju: '#2e2a30', kulit: '#8a7a68', celana: '#26222a', sepatu: '#1c1a20', tinggi: 1.95 });
  sosok.grup.visible = false;

  // ---------- foto dinding: wajah bapaknya Pak Darman ----------
  const fotoT = E.kanvas(256, 320, (g, W, H) => {
    g.fillStyle = '#c9b48e'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#8a7a5c'; g.fillRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#3a342c'; g.fillRect(58, 196, 140, 110); // bahu/baju tua
    g.beginPath(); g.ellipse(128, 138, 62, 74, 0, 0, 7); g.fillStyle = '#a8845e'; g.fill();
    g.beginPath(); g.ellipse(128, 84, 64, 34, 0, Math.PI, 0); g.fillStyle = '#5c554c'; g.fill(); // rambut samping botak
    g.fillStyle = '#241c16';
    g.beginPath(); g.ellipse(102, 136, 8, 11, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(154, 136, 8, 11, 0, 0, 7); g.fill();
    g.fillRect(84, 116, 36, 7); g.fillRect(136, 116, 36, 7); // alis tebal
    g.beginPath(); g.ellipse(128, 182, 34, 13, 0, 0, Math.PI); g.fillStyle = '#6a6560'; g.fill(); // kumis
    g.strokeStyle = 'rgba(60,44,28,.55)'; g.lineWidth = 5; g.strokeRect(14, 14, W - 28, H - 28);
  });
  const fotoDinding = E.grup(null, 0.3, 2.3, -2.56);
  E.box(fotoDinding, 0.34, 0.43, 0.035, kayuMatte('#3a2818'), 0, 0, 0, 0.008);
  E.add(fotoDinding, new THREE.PlaneGeometry(0.29, 0.38),
    E.std({ map: fotoT, roughness: 0.85, emissive: '#ffffff', emissiveMap: fotoT, emissiveIntensity: 0.14 }), 0, 0, 0.021, false);

  // foto lain yang dibawa Pak Darman (wajah gelap tak dikenal)
  const fotoLainT = E.kanvas(256, 320, (g, W, H) => {
    g.fillStyle = '#b8a888'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#4a4238'; g.fillRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#1e1a20'; g.fillRect(52, 200, 152, 106);
    g.beginPath(); g.ellipse(128, 140, 60, 76, 0, 0, 7); g.fillStyle = '#6a5a4a'; g.fill();
    g.beginPath(); g.ellipse(128, 92, 66, 42, 0, Math.PI, 0); g.fillStyle = '#141216'; g.fill();
    g.fillStyle = '#0e0c10';
    g.beginPath(); g.ellipse(103, 140, 10, 15, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(153, 140, 10, 15, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(128, 196, 17, 9, 0, 0, 7); g.fill();
  });
  const fotoBawa = E.grup(null, 0, -5, 0);
  E.box(fotoBawa, 0.4, 0.52, 0.03, kayuMatte('#3a2818'), 0, 0, 0, 0.008);
  E.add(fotoBawa, new THREE.PlaneGeometry(0.35, 0.47),
    E.std({ map: fotoLainT, roughness: 0.85, emissive: '#ffffff', emissiveMap: fotoLainT, emissiveIntensity: 0.12 }), 0, 0, 0.018, false);
  fotoBawa.visible = false;

  // ---------- gelas kopi kedua (bergerak mengikuti cerita) ----------
  const gelas2 = E.grup(null, 0.6, 0.875, -0.85);
  E.cyl(gelas2, 0.095, 0.016, E.cat('#d8cfc0', 0.35), 0, 0.008, 0, 20);
  E.tembus.push(E.cyl(gelas2, 0.058, 0.13, E.std({ color: '#a86a34', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.34, emissive: '#3a1e08', emissiveIntensity: 0.5 }), 0, 0.078, 0, 20));
  const permukaan2 = E.cyl(gelas2, 0.052, 0.012, E.std({ color: '#241106', roughness: 0.08 }), 0, 0.14, 0, 20);
  const debuDiKopi = E.cyl(gelas2, 0.04, 0.008, E.cat('#14100c', 1), 0.008, 0.148, 0.005, 18);
  debuDiKopi.visible = false;
  const uap2 = E.halo(gelas2, '#ffe8d0', 0.36, 0, 0.3, 0, 0.16, 0.6); uap2.scale.set(0.2, 0.45, 1);
  gelas2.visible = false;
  // debu hitam jatuh dari sambungan seng ke kopi
  const debuJatuh = E.grup(null, 0.6, 0, -0.85);
  const butirDebu = [];
  for (let i = 0; i < 26; i++) {
    const b = E.bola(debuJatuh, 0.007 + acak() * 0.01, E.cat('#171310', 1),
      (acak() - 0.5) * 0.09, 1.1 + acak() * 1.2, (acak() - 0.5) * 0.09);
    b.castShadow = false; butirDebu.push(b);
  }
  debuJatuh.visible = false;
  // aliran tuang dari ketel ke gelas kedua
  const aliran = E.cyl(null, 0.013, 0.34, E.std({ color: '#c8863a', roughness: 0.15, emissive: '#7a4a18', emissiveIntensity: 0.35 }), 0.6, 1.16, -0.85, 10);
  aliran.visible = false;

  // ---------- bekas telapak basah di bangku ----------
  const telapakT = E.kanvas(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(24,20,26,.88)';
    g.beginPath(); g.ellipse(128, 158, 52, 62, 0, 0, 7); g.fill(); // telapak
    const jari = [[52, 84, 17, 46, -0.35], [92, 58, 18, 58, -0.12], [132, 50, 18, 62, 0.02], [170, 60, 17, 54, 0.16], [204, 92, 15, 40, 0.4]];
    for (const [x, y, a, b, r] of jari) { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(190,214,240,.5)'; g.lineWidth = 5;
    g.beginPath(); g.ellipse(128, 158, 58, 68, 0, 0.4, 2.4); g.stroke(); // kilau basah tepi
  });
  const telapak = E.add(null, new THREE.PlaneGeometry(0.42, 0.42),
    new THREE.MeshBasicMaterial({ map: telapakT, transparent: true, depthWrite: false }), -0.5, 0.378, 0.30, false);
  telapak.rotation.x = -Math.PI / 2; telapak.rotation.z = 0.25;
  E.tembus.push(telapak); telapak.visible = false;

  // ---------- penanda ketukan: lekuk seng + bayangan jari di langit-langit ----------
  const penanda = E.grup(null, -0.36, 2.62, -0.95);
  const lekuk = E.bola(penanda, 0.2, E.std({ color: '#3e342c', roughness: 0.42, metalness: 0.55 }), 0, 0.1, -0.04);
  lekuk.scale.set(1.35, 0.3, 0.55);
  const retakMat = new THREE.MeshBasicMaterial({ color: '#d7e6ee', transparent: true, opacity: 0.22, depthWrite: false });
  for (const r of [0.1, 0.17]) {
    const c = E.add(penanda, new THREE.TorusGeometry(r, 0.006, 6, 40), retakMat, 0, -0.02, 0.02, false);
    c.rotation.x = Math.PI / 2 - 0.2; c.scale.set(1.25, 0.62, 1); E.tembus.push(c);
  }
  // bayangan telapak+jari menekan seng dari atas, tersirat sebelum reveal
  const bayangJari = E.add(penanda, new THREE.PlaneGeometry(0.52, 0.52),
    new THREE.MeshBasicMaterial({ map: telapakT, transparent: true, opacity: 0.62, depthWrite: false }), 0.02, -0.035, 0.03, false);
  bayangJari.rotation.x = Math.PI / 2 - 0.2; bayangJari.rotation.z = 2.75; E.tembus.push(bayangJari);
  penanda.visible = false;
  // lembar seng yang diangkat sosok saat membetulkan (shot 29)
  const sengAngkat = E.box(null, 0.62, 0.04, 0.5, E.std({ color: '#7a6a58', roughness: 0.38, metalness: 0.55 }), 1.25, 3.12, -0.78, 0.005);
  sengAngkat.rotation.x = 0.42; sengAngkat.visible = false;

  // ---------- caption verbatim 69 chunk, timing kata VO terukur ----------
  const CAPTION = [[0.0, "Aku ketuk meja dua,"], [1.16, "atap menjawab tiga."], [2.54, "\"Ojok diketuk maneh!\""], [3.38, "Bu Lastri langsung berdiri."], [6.0, "Sendok di gelas Pak"], [7.04, "Darman ikut bergetar."], [8.42, "\"Paling kucing, Bu,\" kata"], [11.42, "Rian santai."], [11.82, "\"Kucing kok pinter ngitung?\""], [14.52, "Bu Lastri melotot."], [15.08, "Pak Darman cuma menyeruput"], [17.2, "kopinya pelan."], [17.74, "Aku ketuk sekali, atap"], [19.22, "diam saja."], [20.24, "Aku ketuk dua lagi,"], [22.48, "dijawab tiga."], [23.0, "\"Dia hanya menjawab dua"], [24.86, "kali.\" \"Geser, Pak."], [26.64, "Buktikan ngikut siapa.\""], [28.18, "Pak Darman pindah ke"], [29.58, "bangku ujung."], [29.63, "Ketukan di atasnya ikut"], [31.34, "pindah. Rian bertukar tempat"], [32.9, "dengan Pak Darman."], [33.94, "Ketukan menyeberang mengikuti Pak"], [35.66, "Darman lagi."], [36.66, "\"Lho, kok aku terus?\""], [38.42, "Pak Darman menengadah."], [39.8, "\"Sampeyan utang opo karo"], [41.54, "atap?\" Pak Darman diam,"], [43.28, "lalu tertawa kecil."], [45.0, "\"Biasane aku pesen kopi"], [46.62, "loro.\" Malam ini dia"], [48.02, "cuma pesan satu."], [49.96, "Aku tuang kopi kedua,"], [51.52, "uapnya naik."], [52.74, "Di permukaan kopi jatuh"], [54.24, "debu hitam."], [55.36, "Baunya tanah basah, kata"], [57.02, "Rian. Padahal seng itu"], [58.14, "baru kuganti kemarin."], [59.66, "Di atas bangku ada"], [60.88, "bekas telapak basah."], [62.54, "Petir menyambar, atap terlihat"], [65.08, "jelas. Sosok tua berjongkok,"], [67.1, "jarinya menempel seng."], [69.06, "Wajahnya sama dengan foto"], [69.94, "di dinding."], [71.18, "Itu bapaknya Pak Darman,"], [72.46, "pemilik pertama."], [73.82, "Dia meninggal di atap,"], [75.34, "membetulkan seng bocor."], [76.76, "Tiap hujan deras, dia"], [78.22, "pulang minta kopi."], [80.0, "Pak Darman meletakkan kopi"], [81.06, "kedua itu."], [82.4, "\"Nggo Bapak, kayak biasane,\""], [84.48, "katanya pelan."], [86.26, "Ketukan berhenti, gelas kosong"], [87.94, "sendiri perlahan."], [89.42, "Sejak itu, kopi kedua"], [90.9, "selalu kuseduh duluan."], [92.56, "Besoknya Pak Darman membawa"], [93.72, "foto lain."], [95.04, "\"Sing iki ojok sampek"], [96.82, "ngetuk, Mas.\""], [97.9, "Kalau atapmu menjawab, kamu"], [99.16, "ketuk lagi?"], [100.58, "Jawab iya atau tidak."]];
  const PUNCH = new Set(['dua,','tiga.','bergetar.','ngitung?"','menyeruput','diam','tiga.','dua','ujung.','pindah.','lagi.','terus?"','atap?"','loro."','satu.','kedua,','hitam.','basah,','kemarin.','basah.','jelas.','berjongkok,','seng.','dinding.','pertama.','bocor.','kopi.','itu.','biasane,"','berhenti,','perlahan.','duluan.','lain.','ngetuk,','lagi?','tidak.']);
  const teks = (g, t, x, y, u, warna) => { g.font = `bold ${u}px Judul, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = u * 0.2; g.strokeStyle = 'rgba(20,10,18,.92)'; g.strokeText(t, x, y); g.fillStyle = warna; g.fillText(t, x, y); };
  const subtitle = (g, s) => {
    let cur = null;
    for (let i = 0; i < CAPTION.length; i++) {
      const [t0, t] = CAPTION[i];
      const t1 = i + 1 < CAPTION.length ? CAPTION[i + 1][0] : 101.44;
      if (s >= t0 && s < t1 + 0.45) cur = t;
    }
    if (!cur) return;
    const kata = cur.split(' ');
    let u = 52;
    g.font = `bold ${u}px Judul`;
    const lebar = g.measureText(cur.toUpperCase()).width;
    if (lebar > 900) u = Math.floor(u * 900 / lebar);
    g.font = `bold ${u}px Judul`;
    let x = 540 - g.measureText(cur.toUpperCase()).width / 2;
    for (const k of kata) {
      const t = (k + ' ').toUpperCase();
      teks(g, t, x, 1712, u, PUNCH.has(k) ? '#ffb020' : '#ffffff');
      g.font = `bold ${u}px Judul`; x += g.measureText(t).width;
    }
  };
  const vignette = (g) => {
    const r = g.createRadialGradient(540, 900, 480, 540, 960, 1300);
    r.addColorStop(0, 'rgba(4,10,14,0)'); r.addColorStop(0.62, 'rgba(4,10,14,.06)'); r.addColorStop(1, 'rgba(2,6,10,.38)');
    const atas = g.createLinearGradient(0, 0, 0, 1920);
    atas.addColorStop(0, 'rgba(3,14,20,.2)'); atas.addColorStop(0.32, 'rgba(3,14,20,0)');
    atas.addColorStop(0.78, 'rgba(3,12,18,0)'); atas.addColorStop(1, 'rgba(2,8,14,.28)');
    g.fillStyle = atas; g.fillRect(0, 0, 1080, 1920);
    g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
  };

  // ---------- 38 shot mengikuti timing kalimat VO ----------
  // cam: [pos, lihat, fov, fokus]; tokoh: g=Galih l=Lastri r=Rian d=Darman
  const C = {
    galih: [[-0.95, 1.88, 2.35], [-0.34, 1.3, -1.35], 46, 3.8],
    galihDekat: [[0.12, 1.8, 2.35], [-0.36, 1.36, -1.4], 44, 3.7],
    lastri: [[1.15, 1.58, 3.15], [1.85, 1.02, 0.45], 46, 2.9],
    rian: [[-1.72, 1.55, 2.35], [-1.24, 1.04, 0.25], 44, 2.3],
    darmanTengah: [[0.02, 1.62, 3.0], [0.3, 1.05, 0.2], 46, 2.95],
    darmanKanan: [[0.62, 1.82, 3.95], [1.48, 1.1, 0.2], 50, 3.9],
    darmanKiri: [[-1.85, 1.8, 3.55], [-1.26, 1.12, 0.2], 48, 3.6],
    lebar: [[-2.0, 2.3, 5.15], [0.25, 1.0, -0.9], 52, 6.6],
    gelas: [[-0.78, 1.42, 0.62], [0.24, 0.95, -0.42], 40, 1.45],
    gelas2: [[0.12, 1.52, 0.5], [0.6, 0.95, -0.85], 40, 1.5],
    bangku: [[-0.95, 1.28, 1.6], [-0.48, 0.5, 0.22], 42, 1.55],
    foto: [[0.3, 2.28, 0.3], [0.3, 2.3, -2.56], 40, 2.86],
    atapLuar: [[-1.55, 3.35, 3.55], [0.55, 2.72, -1.2], 48, 5.4],
    atapDekat: [[-1.15, 3.55, 2.8], [0.92, 3.15, -1.25], 46, 4.6],
    tuang: [[-0.85, 1.68, 2.2], [0.3, 1.1, -1.0], 45, 3.3],
  };
  const SHOTS = [
    // 1 hook
    { t: [0, 2.54], cam: [[-0.92, 1.5, 2.25], [-0.32, 1.42, -1.3], 47, 3.7], g: { wajah: 'ngeri', dongak: 8, lihat: [3, -13] }, l: { wajah: 'panik', kiri: 'kepala', dongak: 7, lihat: [-9, -12] }, r: { wajah: 'kaget', dongak: 6, lihat: [0, -10] }, d: { wajah: 'datar', dongak: 4, lihat: [0, -8] }, tanda: -0.36 },
    { t: [2.54, 6.0], cam: C.lastri, l: { wajah: 'panik', bicara: 1, lihat: [-8, -4] }, g: { wajah: 'ngeri', dongak: 6, lihat: [6, -8] } },
    { t: [6.0, 8.42], cam: C.gelas, d: { wajah: 'datar', lihat: [0, 6] }, getar: 1 },
    { t: [8.42, 11.82], cam: C.rian, r: { wajah: 'waspada', bicara: 1, lihat: [9, -2] }, l: { wajah: 'panik', lihat: [-9, 0] } },
    { t: [11.82, 15.08], cam: C.lastri, l: { wajah: 'panik', bicara: 1, lihat: [-10, -2] }, r: { wajah: 'waspada', lihat: [9, 0] } },
    { t: [15.08, 17.74], cam: C.darmanTengah, d: { wajah: 'datar', lihat: [0, 4] }, sembunyiGelas: 1 },
    { t: [17.74, 20.24], cam: C.galih, g: { wajah: 'ngeri', dongak: 9, lihat: [2, -13] }, l: { wajah: 'panik', dongak: 7, lihat: [-6, -10] }, d: { wajah: 'datar', dongak: 5, lihat: [0, -8] } },
    { t: [20.24, 23.0], cam: C.galih, g: { wajah: 'ngeri', dongak: 9, lihat: [2, -13] }, l: { wajah: 'panik', kiri: 'kepala', dongak: 7, lihat: [-6, -10] }, r: { wajah: 'kaget', dongak: 6, lihat: [0, -10] }, tanda: -0.36 },
    { t: [23.0, 25.42], cam: [[-0.62, 1.92, 2.3], [-0.36, 1.36, -1.4], 44, 3.7], g: { wajah: 'kaget', bicara: 1, lihat: [4, -4] } },
    { t: [25.42, 28.18], cam: C.rian, r: { wajah: 'waspada', bicara: 1, lihat: [10, -2] }, d: { wajah: 'datar', lihat: [-8, 0] } },
    { t: [28.18, 29.58], cam: [[-2.45, 2.45, 5.9], [0.4, 1.0, -0.9], 54, 7.2], d: { wajah: 'waspada', lihat: [6, -4] }, l: { wajah: 'panik', lihat: [-6, 0] }, r: { wajah: 'waspada', lihat: [9, 0] }, g: { wajah: 'ngeri', lihat: [6, -4] } },
    { t: [29.58, 31.9], cam: C.darmanKanan, d: { wajah: 'kaget', dongak: 10, lihat: [0, -13] }, tanda: 1.55 },
    { t: [31.9, 33.94], cam: C.lebar, d: { wajah: 'waspada', lihat: [-6, -2] }, r: { wajah: 'waspada', lihat: [6, -2] }, l: { wajah: 'panik', kiri: 'kepala', lihat: [0, -6] }, g: { wajah: 'ngeri', dongak: 6, lihat: [0, -10] } },
    { t: [33.94, 36.66], cam: C.darmanKiri, d: { wajah: 'kaget', dongak: 10, lihat: [0, -13] }, r: { wajah: 'kaget', dongak: 8, lihat: [-8, -10] }, tanda: -1.55 },
    { t: [36.66, 39.8], cam: C.darmanKiri, d: { wajah: 'waspada', bicara: 1, lihat: [2, -12] } },
    { t: [39.8, 42.14], cam: C.lastri, l: { wajah: 'panik', bicara: 1, lihat: [-10, 0] }, d: { wajah: 'datar', lihat: [9, 2] } },
    { t: [42.14, 45.0], cam: C.darmanKiri, d: { wajah: 'datar', lihat: [4, 0] } },
    { t: [45.0, 47.54], cam: C.darmanKiri, d: { wajah: 'waspada', bicara: 1, lihat: [5, -2] } },
    { t: [47.54, 49.96], cam: [[-1.9, 1.7, 2.9], [-1.24, 1.0, 0.1], 44, 3.0], d: { wajah: 'datar', lihat: [2, 8] }, gelasKiri: 1 },
    { t: [49.96, 52.74], cam: C.tuang, g: { wajah: 'ngeri', lihat: [6, 8] }, tuang: 1, gelas2: 1 },
    { t: [52.74, 55.36], cam: C.gelas2, gelas2: 1, debu: 1 },
    { t: [55.36, 57.68], cam: [[0.62, 1.82, 3.95], [1.48, 1.1, 0.2], 50, 3.9], r: { wajah: 'waspada', miring: 0.06, lihat: [8, 6] }, gelas2: 1, debu: 1 },
    { t: [57.68, 59.66], cam: [[-0.75, 1.12, 2.45], [-0.25, 1.75, -1.3], 47, 4.0], g: { wajah: 'ngeri', lihat: [2, -14] }, gelas2: 1, debu: 1 },
    { t: [59.66, 62.54], cam: [[-0.12, 1.78, 1.62], [-0.46, 0.4, 0.26], 40, 1.85], telapak: 1, gelas2: 1, debu: 1 },
    { t: [62.54, 65.58], cam: [[-2.85, 2.0, 4.3], [0.35, 1.75, -1.1], 48, 5.6], g: { wajah: 'ngeri', dongak: 10, lihat: [0, -13] }, l: { wajah: 'panik', kiri: 'kepala', dongak: 9, lihat: [-4, -12] }, r: { wajah: 'kaget', dongak: 9, lihat: [0, -12] }, d: { wajah: 'kaget', dongak: 10, lihat: [0, -13] }, kilat: 0.32, telapak: 1, gelas2: 1 },
    { t: [65.58, 69.06], cam: [[-0.25, 2.55, 2.55], [0.92, 3.02, -1.3], 42, 4.0], sosok: 1, kilat: 0.18, d: { wajah: 'kaget', dongak: 10, lihat: [0, -13] }, g: { wajah: 'ngeri', dongak: 9, lihat: [4, -12] } },
    { t: [69.06, 71.18], cam: [[0.16, 2.34, -1.42], [0.3, 2.3, -2.56], 38, 1.15], g: { wajah: 'kaget', lihat: [8, -6] }, d: { wajah: 'datar', lihat: [8, -6] } },
    { t: [71.18, 73.82], cam: [[-2.0, 1.5, 2.55], [-1.26, 1.14, 0.3], 42, 2.6], d: { wajah: 'datar', dongak: 6, lihat: [4, -10] } },
    { t: [73.82, 76.76], cam: [[-0.05, 3.25, 1.85], [0.92, 3.08, -1.3], 42, 3.4], sosok: 1, sengAngkat: 1, kilat: 0.16, sepia: 1 },
    { t: [76.76, 80.0], cam: [[-2.35, 1.85, 3.15], [0.72, 2.62, -1.25], 46, 4.8], sosok: 1, d: { wajah: 'datar', dongak: 10, lihat: [0, -13] } },
    { t: [80.0, 82.4], cam: [[-1.2, 1.74, 3.25], [0.25, 1.08, 0.3], 46, 3.4], d: { wajah: 'datar', lihat: [4, 6] }, gelas2: 'darman' },
    { t: [82.4, 86.26], cam: [[-1.2, 1.72, 3.25], [0.25, 1.12, 0.3], 46, 3.4], d: { wajah: 'datar', bicara: 1, lihat: [2, -12] }, gelas2: 'bangku' },
    { t: [86.26, 89.42], cam: [[0.02, 1.34, 1.2], [0.56, 0.92, -0.28], 40, 1.6], gelas2: 'bangku', kosong: 1 },
    { t: [89.42, 92.56], cam: C.tuang, g: { wajah: 'waspada', lihat: [6, 8] }, tuang: 1, gelas2: 1 },
    { t: [92.56, 95.04], cam: C.lebar, d: { wajah: 'datar', kanan: 'bawa', kiri: 'bawa', lihat: [6, -2] }, g: { wajah: 'waspada', lihat: [-8, 0] }, fotoBawa: 1, gelas2: 1 },
    { t: [95.04, 97.9], cam: [[-0.95, 1.62, 3.7], [-0.55, 1.12, 0.55], 44, 3.3], d: { wajah: 'datar', kanan: 'bawa', kiri: 'bawa', bicara: 1, lihat: [5, -2] }, fotoBawa: 1 },
    { t: [97.9, 100.58], cam: [[0.12, 1.8, 2.35], [-0.36, 1.36, -1.4], 44, 3.7], g: { wajah: 'ngeri', lihat: [0, -2] }, gelas2: 1 },
    { t: [100.58, 101.6], cam: [[-0.95, 1.88, 2.35], [-0.34, 1.3, -1.35], 46, 3.8], g: { wajah: 'senyum', lihat: [0, -2] }, gelas2: 1 },
  ];
  const mulus01 = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const campur = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const gerakKe = (s, t0, t1, a, b, lengkung = 0) => {
    const k = mulus01((s - t0) / (t1 - t0));
    const p = campur(a, b, k);
    if (lengkung) p[2] += Math.sin(k * Math.PI) * lengkung;
    return { pos: p, jalan: s > t0 && s < t1 };
  };
  function posisi(s) {
    // DENAH DUDUK ANTI-TEMBUS (perbaikan verdict bos): bangku depan z=0,22,
    // pelanggan duduk di z=0,34 kaki menapak lantai di depan bangku, jarak
    // antar-kartu >= lebar kartu. Galih z=-1,45 bebas bangku belakang.
    // Jalur jalan di depan bangku (z>=0,62) tidak menembus meja/bangku.
    let l = { pos: [1.32, 0, 0.46], jalan: false };
    if (s >= 4.95) l = gerakKe(s, 4.95, 6.2, [1.32, 0, 0.46], [2.02, 0, 0.6], 0.25);
    let r = { pos: [-1.28, 0, 0.46], jalan: false };
    if (s >= 32.05) r = gerakKe(s, 32.05, 33.5, [-1.28, 0, 0.46], [1.32, 0, 0.46], 0.3);
    let d = { pos: [0.22, 0, 0.46], jalan: false };
    if (s >= 28.18 && s < 31.9) d = gerakKe(s, 28.55, 29.7, [0.22, 0, 0.46], [1.32, 0, 0.46], 0.72);
    else if (s >= 31.9 && s < 80.0) d = gerakKe(s, 32.05, 33.5, [1.32, 0, 0.46], [-1.28, 0, 0.46], 0.85);
    else if (s >= 80.0 && s < 86.26) d = gerakKe(s, 79.0, 80.3, [-1.28, 0, 0.46], [0.25, 0, 0.82], 0.45);
    else if (s >= 86.26 && s < 92.56) d = gerakKe(s, 86.26, 88.6, [0.25, 0, 0.82], [-1.28, 0, 0.46], 0.45);
    else if (s >= 92.56) d = gerakKe(s, 92.56, 94.2, [-2.7, 0, 1.3], [-0.95, 0, 0.98]);
    let g = { pos: [-0.36, 0, -1.45], jalan: false };
    if (s >= 49.3 && s < 53.4) g = s < 52.6 ? gerakKe(s, 49.3, 50.1, [-0.36, 0, -1.45], [0.02, 0, -1.42]) : gerakKe(s, 52.6, 53.4, [0.02, 0, -1.42], [-0.36, 0, -1.45]);
    else if (s >= 88.7 && s < 93.0) g = s < 92.3 ? gerakKe(s, 88.7, 89.5, [-0.36, 0, -1.45], [0.02, 0, -1.42]) : gerakKe(s, 92.3, 93.0, [0.02, 0, -1.42], [-0.36, 0, -1.45]);
    const besok = s >= 92.56;
    return { g, l, r, d, besok };
  }

  E.scene.traverse((o) => { if (o.isSprite) o.material.opacity *= 0.34; });
  const easeIO = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const easeOut = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const easeBack = (x) => { x = Math.min(1, Math.max(0, x)); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const jepit = (x, a, b) => Math.min(b, Math.max(a, x));
  const PUKUL_GALIH = [0.24, 0.70, 18.04, 20.56, 20.76, 99.50];
  const PUKUL_ATAP = [1.46, 1.72, 1.98, 21.70, 21.95, 22.20];
  const PUKUL_ATAP2 = [30.95, 31.20, 31.45, 34.42, 34.70, 34.98];
  const kejut = (waktu, titik) => { let v = 0; for (const tp of titik) { const d = waktu - tp; if (d >= 0 && d < 0.55) v = Math.max(v, Math.exp(-d * 7) * Math.cos(d * 22)); } return v; };
  return (sLokal) => {
    const s = sLokal + OFFSET;
    const idx = Math.max(0, SHOTS.findIndex((sh) => s >= sh.t[0] && s < sh.t[1]));
    const sh = SHOTS[idx < 0 ? SHOTS.length - 1 : idx];
    const shPrev = SHOTS[Math.max(0, idx - 1)];
    const P = posisi(s);
    const prog = Math.min(1, Math.max(0, (s - sh.t[0]) / (sh.t[1] - sh.t[0])));
    // KAMERA HIDUP: push-in 7-11% per shot dengan ease masuk-keluar dan
    // jeda (plateau) di tengah saat kata kerja, pan lateral mengikuti arah
    // subjek, napas kamera sangat halus. Bukan dorong 2% seragam.
    const lebarShot = sh.cam[2] >= 50;
    const segReveal = s >= 59 && s < 79.5;
    const push = segReveal ? 0.17 : lebarShot ? 0.055 : 0.095;
    const kPush = easeIO(jepit(prog * 1.25, 0, 1)) * 0.75 + easeIO(jepit((prog - 0.55) / 0.45, 0, 1)) * 0.25;
    const arahPan = (sh.cam[1][0] - sh.cam[0][0]) >= 0 ? 1 : -1;
    const pan = Math.sin(easeIO(prog) * Math.PI * 0.5) * (segReveal ? (sh.telapak || sh.cam[2] <= 38 ? 0.05 : 0.24) : 0.09) * arahPan;
    const camPos = sh.cam[0].map((v, i) => v + (sh.cam[1][i] - v) * push * kPush);
    camPos[0] += pan;
    camPos[1] += Math.sin(s * 0.9) * (segReveal ? 0.03 : 0.012) + kPush * (segReveal ? 0.07 : 0.03);
    const camLihat = [sh.cam[1][0] + pan * 0.55, sh.cam[1][1] + Math.sin(s * 0.7 + 1.3) * 0.008, sh.cam[1][2]];
    return {
      cuaca: 'warkopHororTerang',
      tahap: { bayang: true, pantul: 0, lampu: 1 },
      kamera: { pos: camPos, lihat: camLihat, fov: sh.cam[2] - kPush * 1.6 },
      fokus: sh.cam[3],
      lukis: (g) => {
        const kilatA = Math.max(0, 0.5 * Math.exp(-Math.max(0, s - 63.14) * 6) * (s >= 63.14 ? 1 : 0),
          0.3 * Math.exp(-Math.max(0, s - 64.46) * 6) * (s >= 64.46 ? 1 : 0),
          0.34 * Math.exp(-Math.max(0, s - 65.68) * 5) * (s >= 65.68 ? 1 : 0));
        if (kilatA > 0.02) { g.fillStyle = `rgba(210,226,255,${kilatA})`; g.fillRect(0, 0, 1080, 1920); }
        if (sh.sepia) { g.fillStyle = 'rgba(190,140,70,.16)'; g.fillRect(0, 0, 1080, 1920); }
        vignette(g); subtitle(g, s);
      },
      gerak: () => {
        // hujan jatuh per butir, wrap sendiri-sendiri di bawah->atas (tidak ada
        // lompatan pola serempak tiap 0,35 dtk seperti geser grup lama)
        for (const b of butirHujan) b.r.position.y = 0.25 + (((b.y0 - s * 1.9) % 3.4) + 3.4) % 3.4;
        bohlam[1].visible = !(s >= 69.06 && s < 71.18); // bohlam depan foto disembunyikan saat insert foto
        bohlam.forEach((g, i) => { g.rotation.z = Math.sin(s * 0.9 + i * 2.1) * (s >= 59 && s < 79.5 ? 0.055 : 0.022); g.rotation.x = Math.cos(s * 0.7 + i * 1.7) * 0.012; });
        kap.rotation.z = Math.sin(s * 0.75) * 0.02 + kejut(s, PUKUL_ATAP) * 0.015; kap.rotation.x = Math.cos(s * 0.6) * 0.012;
        // ===== LAPIS GERAK HIDUP (proof) =====
        const POSE = { turun: [[122, 455], [118, 535]], pinggang: [[190, 460], [96, 505]], pegang: [[150, 505], [70, 462]], tunjuk: [[160, 430], [232, 380]], kepala: [[205, 340], [128, 235]], ketuk: [[200, 398], [205, 442]], ketukNaik: [[198, 386], [202, 398]], seruput: [[150, 470], [10, 388]], makan: [[150, 465], [14, 362]], hitung: [[185, 430], [205, 330]], tuang: [[195, 435], [208, 425]], letak: [[170, 480], [150, 560]], bawa: [[150, 505], [62, 470]], tahan: [[185, 430], [205, 360]] };
        const campurPose = (a, b, k, lengkung = 26) => {
          const A = POSE[a] || POSE.turun, B = POSE[b] || POSE.turun;
          const e = easeBack(k);
          return [0, 1].map((i) => [A[i][0] + (B[i][0] - A[i][0]) * e,
            A[i][1] + (B[i][1] - A[i][1]) * e - Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * lengkung * (i ? 1 : 0.45)]);
        };
        // denyut ketukan: antisipasi naik pelan, hantam turun cepat, kontak, pantul
        const denyutKetuk = (waktu, pukul) => {
          let y = 0;
          for (const tp of pukul) {
            const d = waktu - tp;
            if (d > -0.34 && d < 0) y = Math.min(y, -34 * easeOut((d + 0.34) / 0.34)); // antisipasi angkat
            else if (d >= 0 && d < 0.09) y = Math.max(y, -34 + 40 * (d / 0.09) * (d / 0.09)); // hantam
            else if (d >= 0.09 && d < 0.2) y = Math.max(y, 6 - (d - 0.09) / 0.11 * 6); // kontak+lepas
          }
          return y;
        };

        // ===== LAPIS VERB-SYNC (bos 2026-12-31): aksi di kata kerja =====
        // [tokoh, antisipasi, puncak(=kata+0,1), settle, {kanan,kiri,wajah,
        //  dongak,lihat,condong,kepalaY,mulutAksi,geleng,angguk}]
        const AKSI = [
          ['g', 0.0, 0.24, 1.05, { kanan: 'ketuk', dongak: 8, lihat: [3, -13] }],
          ['l', 2.95, 3.28, 4.1, { kanan: 'tunjuk', kiri: 'kepala', lihat: [-8, -4] }],
          ['l', 4.8, 5.22, 6.3, { kanan: 'letak', kiri: 'pinggang', condong: 6 }],
          ['r', 8.55, 8.88, 10.2, { kanan: 'tunjuk', condong: -4, lihat: [9, -2] }],
          ['l', 12.05, 12.48, 13.4, { kanan: 'tunjuk', kiri: 'pinggang', lihat: [-10, -2] }],
          ['l', 13.7, 14.16, 15.0, { wajah: 'panik', condong: 9, kepalaY: 6, lihat: [-10, 0] }],
          ['d', 15.45, 15.88, 16.75, { kanan: 'seruput', kepalaY: 10, condong: 5, lihat: [0, 8], mulutAksi: 'seruput' }],
          ['d', 16.35, 16.85, 17.65, { kiri: 'makan', kepalaY: 8, condong: 4, lihat: [0, 8], mulutAksi: 'kunyah' }],
          ['g', 17.65, 18.04, 18.85, { kanan: 'ketuk', dongak: 9, lihat: [2, -13] }],
          ['g', 20.15, 20.56, 21.45, { kanan: 'ketuk', dongak: 9, lihat: [2, -13] }],
          ['g', 23.2, 23.62, 24.9, { kanan: 'tunjuk', lihat: [4, -4] }],
          ['r', 25.2, 25.52, 26.3, { kanan: 'tunjuk', lihat: [10, -2] }],
          ['r', 26.35, 26.72, 27.6, { kanan: 'tunjuk', condong: 6, lihat: [10, -2] }],
          ['d', 36.85, 37.18, 38.1, { kanan: 'pegang', lihat: [2, -6] }],
          ['d', 38.35, 38.80, 39.7, { dongak: 10, lihat: [2, -13] }],
          ['l', 40.3, 40.68, 41.6, { kanan: 'tunjuk', lihat: [-10, 0] }],
          ['d', 42.3, 42.68, 43.35, { kepalaY: 12, lihat: [0, 10] }],
          ['d', 43.25, 43.58, 44.8, { wajah: 'tawa', angguk: 1, condong: -5 }],
          ['d', 45.7, 46.14, 47.3, { kanan: 'hitung', kiri: 'hitung', lihat: [5, -2] }],
          ['d', 48.25, 48.64, 49.7, { kanan: 'letak', lihat: [2, 8] }],
          ['g', 49.9, 50.34, 51.7, { kanan: 'tuang', lihat: [6, 8], condong: 6 }],
          ['r', 55.05, 55.46, 56.9, { condong: -13, kepalaY: 16, lihat: [-8, 10] }],
          ['g', 58.15, 58.56, 59.5, { kanan: 'tunjuk', dongak: 11, lihat: [2, -14] }],
          ['g', 69.7, 70.12, 71.0, { kanan: 'tunjuk', lihat: [8, -6] }],
          ['d', 72.25, 72.66, 73.6, { kanan: 'tahan', dongak: 7, lihat: [4, -10] }],
          ['d', 80.15, 80.64, 81.9, { kanan: 'letak', lihat: [4, 6], condong: 6 }],
          ['d', 82.15, 82.50, 85.9, { kanan: 'tahan', dongak: 9, lihat: [2, -12] }],
          ['g', 90.85, 91.30, 92.4, { kanan: 'tuang', lihat: [6, 8], condong: 6 }],
          ['d', 95.9, 96.40, 97.7, { geleng: 1 }],
          ['g', 98.25, 98.60, 99.2, { dongak: 10, lihat: [0, -13] }],
          ['g', 99.1, 99.50, 100.4, { kanan: 'ketuk', lihat: [0, -4] }],
          ['g', 100.35, 100.68, 101.52, { kanan: 'tahan', angguk: 1, wajah: 'senyum' }],
          // PROOF REVEAL: beat frasa 59-79, ekspresi/tatapan/tangan berganti
          ['g', 59.55, 59.95, 60.9, { kanan: 'tunjuk', condong: 8, kepalaY: 12, lihat: [-6, 12] }],
          ['d', 60.75, 61.15, 62.4, { wajah: 'kaget', kanan: 'tahan', condong: -8, lihat: [8, 10] }],
          ['l', 62.45, 62.8, 63.7, { wajah: 'panik', kiri: 'kepala', kanan: 'kepala', condong: -10, lihat: [-8, -14] }],
          ['r', 63.2, 63.55, 64.5, { wajah: 'kaget', kanan: 'tunjuk', dongak: 12, lihat: [4, -14] }],
          ['g', 64.2, 64.6, 65.5, { wajah: 'ngeri', kanan: 'tahan', dongak: 12, lihat: [6, -14] }],
          ['d', 65.5, 65.9, 67.0, { wajah: 'kaget', kanan: 'tunjuk', dongak: 12, lihat: [2, -14] }],
          ['g', 66.8, 67.2, 68.4, { wajah: 'takut', kiri: 'pegang', condong: -7, lihat: [8, -12] }],
          ['d', 67.9, 68.3, 69.2, { wajah: 'waspada', kanan: 'tahan', condong: 7, lihat: [6, -8] }],
          ['g', 69.55, 69.95, 70.9, { wajah: 'kaget', kanan: 'tunjuk', lihat: [10, -8] }],
          ['d', 70.3, 70.7, 71.6, { wajah: 'datar', kanan: 'tahan', condong: -6, lihat: [10, -8] }],
          ['d', 71.4, 71.85, 72.9, { wajah: 'waspada', kanan: 'pegang', dongak: 8, lihat: [4, -12] }],
          ['d', 72.9, 73.3, 74.2, { wajah: 'datar', kepalaY: 14, lihat: [0, 12] }],
          ['g', 76.6, 77.0, 78.0, { wajah: 'takut', kanan: 'tahan', dongak: 11, lihat: [8, -14] }],
          ['d', 77.7, 78.15, 79.4, { wajah: 'waspada', kanan: 'tunjuk', dongak: 11, lihat: [2, -14] }],
        ];
        const amplop = (a) => {
          const [, t0, tp, t1] = a;
          if (s < t0 || s > t1) return 0;
          const masuk = easeOut(jepit((s - t0) / Math.max(0.05, tp - t0), 0, 1));
          const keluar = s > t1 - 0.4 ? jepit((t1 - s) / 0.4, 0, 1) : 1;
          return masuk * keluar;
        };
        const campurKoord = (A, B, k) => [0, 1].map((i) => [A[i][0] + (B[i][0] - A[i][0]) * k, A[i][1] + (B[i][1] - A[i][1]) * k]);
        const bicara = () => 0; // lipsync lama (sinus palsu) dimatikan, diganti track terukur
        const FASE = { g: 0.0, l: 1.7, r: 3.1, d: 4.6 };
        const pasang = (tokoh, skala, P0, o, oPrev, kunci, tampak = true, bawaan = 'santai') => {
          tokoh.grup.visible = tampak;
          const fase = FASE[kunci]; const segR = s >= 59 && s < 79.5;
          const sejakShot = s - sh.t[0];
          const kPose = jepit(sejakShot / 0.5, 0, 1);          // transisi pose 0,5 dtk
          const kKepala = easeIO(jepit(sejakShot / 0.42, 0, 1)); // kepala menoleh
          const poseKini = (sisi) => (o && o[sisi]) || 'turun';
          const poseLalu = (sisi) => (oPrev && oPrev[sisi]) || poseKini(sisi);
          let lenganKiri = campurPose(poseLalu('kiri'), poseKini('kiri'), kPose);
          let lenganKanan = campurPose(poseLalu('kanan'), poseKini('kanan'), kPose);
          // jalan: ayun lengan berlawanan kaki, condong ke arah gerak, bob badan
          const Pdepan = posisi(Math.min(101.5, s + 0.06));
          const kunciPos = { g: 'g', l: 'l', r: 'r', d: 'd' }[kunci];
          const vx = P0.jalan ? (Pdepan[kunciPos].pos[0] - P0.pos[0]) / 0.06 : 0;
          const kecepatan = Math.abs(vx);
          const langkah = s * (4.2 + kecepatan * 2.6);
          if (P0.jalan) {
            const ayun = Math.sin(langkah) * 30;
            if (poseKini('kiri') === 'turun') lenganKiri = [[130, 452], [118 + ayun, 532 - Math.abs(ayun) * 0.35]];
            if (poseKini('kanan') === 'turun') lenganKanan = [[130, 452], [118 - ayun, 532 - Math.abs(ayun) * 0.35]];
          }
          // duduk/berdiri: pelanggan duduk di bangku, berdiri bertahap di kata
          // berdiri/pindah/bertukar, duduk lagi sesudah sampai. Galih selalu berdiri.
          const transisi = (t0, t1, dari, ke) => dari + (ke - dari) * mulus01((s - t0) / (t1 - t0));
          let duduk = 0;
          if (kunci === 'l') duduk = s < 4.95 ? 1 : transisi(4.95, 5.65, 1, 0);
          else if (kunci === 'r') duduk = s < 32.05 ? 1 : s < 33.5 ? transisi(32.05, 32.6, 1, 0) : transisi(33.5, 34.15, 0, 1);
          else if (kunci === 'd') duduk = s < 28.55 ? 1
            : s < 29.7 ? transisi(28.55, 29.1, 1, 0)
            : s < 32.05 ? transisi(29.7, 30.35, 0, 1)
            : s < 33.5 ? transisi(32.05, 32.6, 1, 0)
            : s < 79.0 ? transisi(33.5, 34.15, 0, 1)
            : transisi(79.0, 79.55, 1, 0);
          if (P.besok && kunci === 'd') duduk = 0;
          // verb-sync: blend lengan/wajah/kepala ke aksi kata kerja
          let wajahAksi = null, dongakAksi = null, lihatAksi = null, condongAksi = 0, kepalaYAksi = 0, mulutAksi = null, miringAksi = 0;
          for (const a of AKSI) {
            if (a[0] !== kunci) continue;
            const k = amplop(a); if (k <= 0) continue;
            const o2 = a[4];
            if (o2.kanan) lenganKanan = campurKoord(lenganKanan, POSE[o2.kanan], k);
            if (o2.kiri) lenganKiri = campurKoord(lenganKiri, POSE[o2.kiri], k);
            if (o2.wajah && k > 0.45) wajahAksi = o2.wajah;
            if (o2.dongak !== undefined) dongakAksi = (dongakAksi || 0) + o2.dongak * k;
            if (o2.lihat) lihatAksi = o2.lihat;
            if (o2.condong) condongAksi += o2.condong * k;
            if (o2.kepalaY) kepalaYAksi += o2.kepalaY * k;
            if (o2.geleng) miringAksi += Math.sin((s - a[2]) * 9) * 0.09 * k;
            if (o2.angguk) kepalaYAksi += Math.abs(Math.sin((s - a[2]) * 7)) * 9 * k;
            if (o2.mulutAksi && k > 0.4) mulutAksi = o2.mulutAksi === 'seruput' ? [0.28, 0.05]
              : [0.12 + 0.24 * Math.abs(Math.sin(s * 9)), 0.35];
            if (kunci === 'g' && o2.kanan === 'ketuk') {
              const dy = denyutKetuk(s, PUKUL_GALIH);
              lenganKanan = campurKoord(lenganKanan, [[198, 392 + dy * 0.55], [204, 442 + dy]], k);
            }
          }
          if (segR && !P0.jalan) { // gerak sekunder terbaca tiap frasa
            const goyang = Math.sin(s * 2.1 + fase * 2.0) * 17, goyang2 = Math.cos(s * 1.7 + fase) * 13;
            lenganKanan = campurKoord(lenganKanan, [[lenganKanan[0][0], lenganKanan[0][1] + goyang2 * 0.4], [lenganKanan[1][0] + goyang * 0.35, lenganKanan[1][1] + goyang]], 1);
            lenganKiri = campurKoord(lenganKiri, [[lenganKiri[0][0], lenganKiri[0][1] - goyang2 * 0.35], [lenganKiri[1][0] - goyang * 0.3, lenganKiri[1][1] - goyang * 0.8]], 1);
          }
          const poseNama = (sisi) => {
            for (const a of AKSI) if (a[0] === kunci && a[4][sisi] && amplop(a) > 0.45) return a[4][sisi];
            return poseKini(sisi);
          };
          // idle hidup: napas, goyang halus, kedip berkala, kejut saat atap menjawab
          const napas = 0.5 + 0.5 * Math.sin(s * 1.9 + fase * 2.2);
          // kedip alami: interval 6,9-8,8 dtk beda per tokoh, awal beda jauh
          // (tidak berpasangan serempak), durasi 0,20 dtk ease halus.
          // Tanpa kedip paksa saat ganti wajah: wajah berganti pas di cut kamera.
          const JADWAL_KEDIP = { g: [14.9, 7.6], l: [17.9, 8.4], r: [13.6, 7.3], d: [16.2, 8.8] };
          const [awalKedip, intervalKedip] = JADWAL_KEDIP[kunci];
          const siklusKedip = (((s - awalKedip) % intervalKedip) + intervalKedip) % intervalKedip;
          const kedip = siklusKedip < 0.20 ? Math.pow(Math.sin(siklusKedip / 0.20 * Math.PI), 1.5) * 0.95 : 0;
          const kj = kunci === 'l' ? kejut(s, PUKUL_ATAP) : kunci === 'd' ? kejut(s, PUKUL_ATAP2) * 0.7 : kejut(s, PUKUL_ATAP) * 0.45;
          const condong = Math.sin(s * 0.83 + fase) * (segR ? 8.5 : 3.2) + (P0.jalan ? Math.sign(vx) * 9 : 0) - kj * 7 + condongAksi;
          const bobY = P0.jalan ? Math.abs(Math.sin(langkah)) * 0.035 : napas * 0.008 + Math.max(0, kj) * 0.02;
          const lihatKini = (o && o.lihat) || [0, 0], lihatLalu = (oPrev && oPrev.lihat) || lihatKini;
          const dongakKini = (o && o.dongak) || 0, dongakLalu = (oPrev && oPrev.dongak) || dongakKini;
          const miringKini = (o && o.miring) || 0, miringLalu = (oPrev && oPrev.miring) || miringKini;
          tokoh.grup.scale.set(skala * (1 + Math.max(0, kj) * 0.02), skala * (1 + napas * 0.006 + Math.max(0, kj) * 0.025), skala);
          tokoh.grup.rotation.z = P0.jalan ? -Math.sign(vx) * 0.035 : Math.sin(s * 0.83 + fase) * 0.008;
          tokoh.set({
            pos: [P0.pos[0], P0.pos[1] + bobY, P0.pos[2]], s, jalan: P0.jalan,
            wajah: wajahAksi || (o && o.wajah) || bawaan, // ganti ekspresi pas cut, tanpa pop 5 frame sesudahnya
            kiri: poseNama('kiri'), kanan: poseNama('kanan'),
            miring: miringLalu + (miringKini - miringLalu) * kKepala + Math.sin(s * 0.7 + fase) * 0.012 - kj * 0.03 + miringAksi,
            bicara: bicara(o),
            lihat: lihatAksi || [lihatLalu[0] + (lihatKini[0] - lihatLalu[0]) * kKepala, lihatLalu[1] + (lihatKini[1] - lihatLalu[1]) * kKepala],
            dongak: dongakLalu + (dongakKini - dongakLalu) * kKepala + kj * 5 + (dongakAksi || 0),
            gerak: { condong, napas, kedip, duduk, langkah, langkahPanjang: P0.jalan ? 0.75 + kecepatan * 0.35 : 1,
              kepalaGeser: [Math.sin(s * 1.15 + fase * 1.4) * (segR ? 9 : 2.4), napas * (segR ? 6 : 2) - kj * 4 + kepalaYAksi], lenganKiri, lenganKanan, mulut: mulutAksi || mulutDi(kunci, s) || (['ngeri','panik','kaget','takut'].includes(wajahAksi || (o && o.wajah) || bawaan) ? [0, 0.5] : null) },
          });
        };
        pasang(galih, 1.1, P.g, sh.g, shPrev.g, 'g', true, 'ngeri');
        pasang(lastri, 0.95, P.l, sh.l, shPrev.l, 'l', !P.besok, 'panik');
        pasang(rian, 0.92, P.r, sh.r, shPrev.r, 'r', !P.besok, 'waspada');
        pasang(darman, 0.92, P.d, sh.d, shPrev.d, 'd', true, 'datar');
        for (const tk of [galih, lastri, rian, darman]) tk.grup.children[0].material.emissiveIntensity = 0.34;
        galih.grup.children[0].material.color.set('#e6d3c0');
        lastri.grup.children[0].material.color.set('#d8c4b4');
        // sosok hanya saat petir/reveal dan kilas balik membetulkan seng
        sosok.grup.visible = !!sh.sosok;
        if (sh.sosok) {
          const kJongkok = easeOut(jepit((s - 66.05) / 0.45, 0, 1));
          const kBetul = amplop(['x', 74.8, 75.16, 76.6, {}]);
          const kMinta = amplop(['x', 78.35, 78.72, 79.9, {}]);
          sosok.grup.scale.set(1.22, 1.22 - 0.18 * Math.max(kJongkok, kBetul * 0.6), 1.22);
          sosok.grup.children[0].material.color.set('#8a94a2'); sosok.grup.children[0].material.emissiveIntensity = 0.2;
          sosok.set({ pos: [0.95, 2.93 - kMinta * 0.1, -1.3 + kMinta * 0.12], s, wajah: 'datar',
            kiri: kBetul > 0.4 ? 'pegang' : 'turun',
            kanan: kBetul > 0.4 ? 'pegang' : kMinta > 0.4 ? 'tahan' : 'ketuk',
            lihat: [0, 10], dongak: 0,
            gerak: { condong: 14 * kJongkok + kMinta * 10, napas: 0.4, kedip: 0, langkah: 0, duduk: 0.9 * Math.max(kJongkok, kBetul * 0.7), kepalaGeser: [0, kBetul * 8],
              lenganKiri: null, lenganKanan: kBetul > 0.4 || kMinta > 0.4 ? null
                : [[185, 455], [150, 545 - amplop(['x', 67.35, 67.74, 68.9, {}]) * 25]], mulut: null } });
        }
        sengAngkat.visible = !!sh.sengAngkat;
        if (sh.sengAngkat) { const kB = amplop(['x', 74.8, 75.16, 76.6, {}]);
          sengAngkat.position.y = 3.02 + kB * 0.14; sengAngkat.rotation.x = 0.18 + kB * 0.3; }
        // penanda ketukan di seng di atas subjek
        const SEMUA_PUKUL = [...PUKUL_ATAP, ...PUKUL_ATAP2];
        penanda.visible = SEMUA_PUKUL.some((tp) => s >= tp - 0.05 && s < tp + 0.5);
        if (penanda.visible) {
          penanda.position.set(s < 28 ? -0.36 : s < 33.9 ? 1.55 : -1.55, 2.62, -0.55);
          const denyut = 1 + Math.abs(kejut(s, SEMUA_PUKUL)) * 0.16;
          penanda.scale.set(denyut, 1 + (denyut - 1) * 0.5, denyut);
        }
        // gelas+sendok ikut bergetar tiap ketukan atap, meluruh
        const getarGelas = Math.abs(kejut(s, SEMUA_PUKUL));
        gelas.rotation.z = Math.sin(s * 26) * 0.02 * getarGelas;
        sendok.rotation.z = -0.5 + Math.sin(s * 25) * 0.1 * getarGelas;
        // sendok bergetar sendiri
        const kGetar = amplop(['x', 7.05, 7.38, 8.35, {}]);
        if (kGetar > 0) sendok.rotation.z = -0.5 + Math.sin(s * 24) * 0.14 * kGetar;
        sendok.rotation.x = Math.sin(s * 21) * 0.1 * kGetar;
        // gelas Pak Darman: di meja, di tangan (sembunyi), atau di ujung kiri
        gelas.visible = !(s >= 15.5 && s < 16.8);
        if (s >= 28.55 && s < 29.7) { const k = mulus01((s - 28.55) / 1.15); gelas.position.set(0.22 + 1.1 * k, 0.875 + Math.sin(k * Math.PI) * 0.16, -0.42); }
        else if (s >= 32.05 && s < 33.5) { const k = mulus01((s - 32.05) / 1.45); gelas.position.set(1.32 - 2.6 * k, 0.875 + Math.sin(k * Math.PI) * 0.16, -0.42); }
        else if (s >= 33.5) gelas.position.set(-1.28, 0.875, -0.42);
        else gelas.position.set(0.22, 0.875, -0.42);
        // gelas kedua
        gelas2.visible = !!sh.gelas2 || (s >= 79.2 && s < 82.4);
        debuDiKopi.visible = s >= 54.2 && s < 57.68;
        if (s >= 79.2 && s < 80.64) gelas2.position.set(P.d.pos[0] + 0.38, 1.02, P.d.pos[2] - 0.35);
        else if (s >= 80.64 && s < 81.1) { const k = mulus01((s - 80.64) / 0.46);
          gelas2.position.set(0.63 + (0.55 - 0.63) * k, 1.02 + (0.875 - 1.02) * k, 0.47 + (-0.28 - 0.47) * k); }
        else if (sh.gelas2 === 'darman' || sh.gelas2 === 'bangku') gelas2.position.set(0.55, 0.875, -0.28);
        else gelas2.position.set(0.6, 0.875, -0.85);
        if (sh.kosong) { const k = Math.min(1, Math.max(0, (s - 87.72) / 1.6)); permukaan2.visible = k < 0.96; permukaan2.position.y = 0.14 - k * 0.105; permukaan2.scale.set(1 - k * 0.25, 1, 1 - k * 0.25); }
        else { permukaan2.visible = true; permukaan2.position.y = 0.14; permukaan2.scale.set(1, 1, 1); }
        debuJatuh.visible = s >= 53.55 && s < 55.3;
        if (debuJatuh.visible) butirDebu.forEach((b, i) => {
          const k = jepit((s - 53.55 - (i % 7) * 0.09) / 0.85, 0, 1);
          b.position.y = 2.35 - k * k * 1.32;
          b.visible = k > 0 && k < 1;
        });
        telapak.visible = s >= 60.9 && !P.besok; telapak.scale.setScalar(s >= 59.66 && s < 62.54 ? 1.3 : 1);
        // menuang: ketel di tangan Galih miring + aliran ke gelas kedua
        const kTuang = Math.max(amplop(['x', 50.05, 50.34, 51.75, {}]), amplop(['x', 91.0, 91.30, 92.45, {}]));
        aliran.visible = kTuang > 0.55;
        aliran.scale.y = Math.max(0.05, kTuang);
        if (kTuang > 0) {
          ketel.position.set(-1.22 + 1.64 * kTuang, 0.875 + 0.165 * kTuang, -0.78 - 0.52 * kTuang);
          ketel.rotation.z = -0.85 * kTuang;
          aliran.position.set(0.6, 1.16, -0.85);
        } else { ketel.position.set(-1.22, 0.875, -0.78); ketel.rotation.z = 0; }
        // foto lain di tangan Pak Darman, datang bersamanya
        fotoBawa.visible = !!sh.fotoBawa;
        if (sh.fotoBawa) {
          fotoBawa.scale.setScalar(0.74); fotoBawa.position.set(P.d.pos[0] + 0.5, 0.86, P.d.pos[2] + 0.32);
          fotoBawa.rotation.y = 0.12;
        }
      },
    };
  };
}
