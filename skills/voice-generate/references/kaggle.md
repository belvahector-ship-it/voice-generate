# Membuat suara di GPU Kaggle

Untuk naskah yang banyak kalimat barunya. Claude mengatur antrean, memeriksa, dan mengulang; Kaggle hanya membuat suara; pembersihan dan pemeriksaan tetap di komputer pengguna.

**Izin dulu.** Contoh suara keluar dari komputer. Minta izin jelas dan sebutkan berkas mana. Pakai dataset dan notebook **privat** di akun pengguna sendiri. Jangan meminta, membaca, atau menampilkan token; pengguna masuk ke CLI sendiri.

## Kapan dipilih

| Keadaan | Pakai |
| --- | --- |
| Belasan kalimat baru atau lebih | Kaggle |
| Beberapa kalimat, atau mengulang satu benih | komputer: antreannya bisa lebih lama daripada pembuatannya |
| Belum ada izin mengunggah | komputer |

Uji 30 Desember 2026, 12 suara: antre 21 menit, lalu 160 detik untuk semuanya (pasang program 23, muat model 60, membuat suara 77). Lama antre tidak bisa ditebak; jangan menjanjikannya.

## Langkah

1. Bersihkan dengung contoh, isi `"kaggle"` di `suara.json` dengan nama akun.
2. `node ALAT/kaggle.mjs siap`. Isinya hanya kalimat yang belum punya suara, dengan semua benih sekaligus. Skrip mencetak perintah berikutnya dan **tidak mengunggah apa pun**.
3. Setelah izin diberikan, unggah dataset, lalu **pastikan alamatnya ditolak tanpa login** sebelum mengirim notebook.
4. Kirim notebook dan pantau di latar belakang, sekali tiap 15-30 detik.
5. Unduh hasilnya, `node ALAT/kaggle.mjs ambil FOLDER`, lalu `node ALAT/suara.mjs periksa`. Hasil yang naskah atau contohnya sudah berubah ditolak otomatis.
6. Yang masih `SALAH` diulang di komputer dengan benih lain.

## Yang perlu diketahui

- **Satu akun hanya boleh 2 sesi GPU**, termasuk yang masih antre. Sesudah itu muncul `Maximum batch GPU session count of 2 reached.` Mengirim ulang tiap 30 detik pernah dicoba: satu kiriman diterima, sembilan ditolak, dan yang akhirnya jalan tetap kiriman pertama.
- CLI tidak punya perintah batal. Pengguna bisa menghentikan sesi dari halaman Kaggle, menu View Active Events.
- Pilih T4 lewat `machine_shape: NvidiaTeslaT4`; notebook perlu internet untuk memasang `omnivoice` dan mengunduh model.
- Kalau antrean macet, buat di komputer. Jangan menahan proyek.
- Sebelum mencampur suara Kaggle dan lokal di satu karya, minta pengguna membandingkannya. Ukurannya setara (ayunan nada 9-14 semiton, dengung 0-0,7 detik), tetapi alat tidak bisa menilai kemiripan.
- Dari 12 suara, 11 cocok dengan naskah dan 1 tersendat. Contoh pendek 6 dari 6 cocok, contoh panjang 5 dari 6. Jumlahnya terlalu sedikit untuk menyebut salah satunya lebih baik.
