# Memeriksa dan mengulang

## Periksa bunyinya, bukan hanya katanya

Transkrip bisa cocok 100% padahal ada bunyi rusak. Dua cacat ini pernah lolos sampai video jadi dan ditemukan pengguna. `suara.mjs` sekarang mengukur keduanya.

| Gejala | Sebab | Perbaikan |
| --- | --- | --- |
| "mmm" pelan di jeda | dengung di rekaman contoh ikut ditiru | bersihkan contohnya; sisanya diredam otomatis di hasil akhir tanpa menggeser waktu kata |
| "eeee", vokal tertahan sampai 1,3 detik | mesin macet di satu bunyi | benih lain. Alat: `macet.py`, ambang 0,35 detik |
| Suku kata berulang ("diurukur") | benih | benih lain |
| Nama atau istilah salah di semua benih | ejaan | `ucapan.json` |
| Angka berbeda | ejaan atau benih | wajib diulang; jangan pernah diloloskan |

## Mengulang dengan hemat

Urutan dari yang paling murah:

1. **Benih lain** untuk adegan itu saja: `BENIH=23,42 node ALAT/suara.mjs 4`.
2. **Perbaiki ejaan** di `ucapan.json`. Istilah asing, singkatan, dan nama ditulis menurut bunyinya; angka dieja otomatis. `terdengar` berisi ejaan transkrip yang bunyinya sama, supaya tidak dihitung salah. Untuk nama orang, coba 2-3 ejaan dan minta pemiliknya mendengarkan.
3. **Ubah naskah:** pecah kalimat panjang, taruh koma di tempat orang berhenti.
4. **Ganti contoh suara** nada itu.
5. **Rekam sendiri** kalimat yang penting. Untuk intonasi ini yang paling pasti. Taruh sebagai `suara/mentah/<id>.wav`, lalu `node ALAT/suara.mjs periksa <id>`.

Jangan mengulang satu adegan panjang karena satu kata. Buat ulang kalimatnya saja, sambung di jeda antarkalimat, samakan kerasnya, beri pudar 15 milidetik di kedua sisi, lalu periksa lagi hasil sambungannya.

Tinjauan otomatis hanya penyaring: dari 15 adegan yang pernah ditandai, 5 yang patut dibuat ulang. Bandingkan transkrip semua percobaan sebelum memutuskan.

## Bank suara

`bank` di `suara.json` menunjuk folder di luar repo mana pun. Setiap suara yang disetujui disimpan menurut sidik kalimat, contoh suara, dan setelannya. Satu video proposal memakai ulang 22 dari 29 adegan dari video sebelumnya.

Isi bank adalah suara pengguna. Perlakukan sebagai data pribadi.

## Mengganti suara satu film yang gambarnya sudah jadi

Pengalaman dari satu film 44 adegan, 14 menit 38 detik.

1. Hitung dulu durasi barunya dari uji satu menit. Cek batas durasi sebelum membuat semuanya, dan pangkas kalimat bila lewat.
2. Samakan tempo antaradegan (`sukuPerDetik`). Lajunya bisa dihitung mundur dari batas durasi.
3. Kalau kata-katanya sama, waktu gambar lama bisa dicocokkan ke suara baru dengan `sejajar.py` dari `video-generate`; gerakannya tidak perlu ditulis ulang. Waktu per kata dari transkripsi pernah meleset 1,5 detik, sedangkan cara ini sekitar 0,08 detik (median).
4. Bab, subtitle, dan durasi versi lama tidak cocok lagi begitu suaranya berubah. Perbarui semuanya.

## Sebelum diunggah ke YouTube

Pilih "Ya" pada pertanyaan konten yang diubah atau sintetis, jangan aktifkan monetisasi bila memakai bobot nonkomersial, dan pastikan data pribadi yang disebut memang boleh dipublikasikan.
