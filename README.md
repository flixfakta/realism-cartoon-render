# Realism Cartoon Render (Kang Galih proof)

Repo render publik untuk channel **Gimana Sih, Kang?** (@gimanasikhang).

Mesin animasinya adalah **Realism Cartoon by Jhonsescobar**:
https://github.com/Jhonsescobar/realism-cartoon-by-jhonsescobar

Terima kasih kepada Jhonsescobar yang membagikan skill ini untuk dipakai
membuat video.

## Cara kerja repo ini

Kode mesin penulis **tidak disimpan dan tidak dibagikan ulang di repo ini**.
Repo ini hanya berisi milik kami sendiri:

- `adegan/galih.js` — adegan Kang Galih kami
- `audio/galih.wav` — audio kami
- `patches/` — diff kecil perubahan kami (marker Galih, pose tepuk,
  data lipsync, flag Chrome)
- `.github/workflows/` — workflow render kami

Saat render berjalan, workflow meng-clone repo asli penulis dari sumbernya
pada commit terpaku, menyalin template-nya di runner, menerapkan patch kami,
lalu me-render frame secara paralel (shard) dan menggabungkannya menjadi
MP4 720x1280.

Untuk memakai mesinnya, silakan kunjungi dan beri bintang di repo aslinya:
https://github.com/Jhonsescobar/realism-cartoon-by-jhonsescobar
