---
name: voice-generate
description: Membuat narasi suara dari naskah dengan meniru suara pengguna sendiri. Pakai saat diminta voiceover, narasi, dubbing, podcast dari teks, kloning suara, tiruan suara, suara AI, OmniVoice, VoiceStudio, atau membuat suara di Kaggle; juga saat narasi terdengar monoton, berdengung, tersendat, macet ("eeee"), atau salah baca. Juga bagian suara dari sebuah video.
---

# Voice generate

Naskah masuk, satu WAV per adegan keluar, lengkap dengan waktu tiap katanya. Bisa dipakai sendiri atau sebagai bagian dari pembuatan video. Pakai bahasa Indonesia santai.

Prinsip utama: **contoh suara menentukan intonasi, dan telinga pengguna yang memutuskan.** Alat di sini hanya menyaring yang jelas salah.

## Sebelum mulai

- Tiru suara hanya dengan izin pemiliknya. Suara orang lain tanpa izin: tolak.
- Rekaman suara adalah data pribadi. Jangan taruh rekaman, hasil suara, atau `suara.json` berisi nama akun di repo publik.
- Berkas yang dikirim lewat chat atau diunggah ke Kaggle **keluar dari komputer**. Katakan sebelum melakukannya.
- Bobot OmniVoice berlisensi CC BY-NC: nonkomersial. Untuk promosi usaha atau konten yang dimonetisasi, katakan dan cari model lain.
- Beri label "suara sintetis (AI)" di karya jadinya.

## Pilih bacaan

| Keperluan | Baca |
| --- | --- |
| Belum punya contoh suara, atau hasilnya monoton | [references/rekaman-dan-nada.md](references/rekaman-dan-nada.md) |
| Memilih model, memasang, atau heran kenapa lambat | [references/model-dan-mesin.md](references/model-dan-mesin.md) |
| Kalimat baru banyak dan pengguna mau memakai GPU awan | [references/kaggle.md](references/kaggle.md) |
| Ada yang salah baca, berdengung, macet; atau mengganti suara satu film | [references/periksa-dan-ulang.md](references/periksa-dan-ulang.md) |

## Alur

1. **Siapkan folder proyek** dari `contoh-proyek/`: `narasi.json` (id, nada, teks), `suara.json` (contoh per nada), `ucapan.json` (ejaan bunyi). Kalau ini bagian dari video, pakai folder proyek videonya.
2. **Naskah disetujui dulu.** Kalimat yang berubah sesudah suara jadi harus dibuat ulang. Tandai nada tiap adegan: penasaran, tenang, atau tegas.
3. **Bersihkan contoh suara**: potong 3-10 detik per nada, rapatkan jeda, hilangkan dengungnya.
4. **Uji satu kalimat per nada**, gabungkan dengan `gabung.mjs`, kirim. **STOP: pengguna memilih dengan telinganya.**
5. **Buat semuanya** di latar belakang. Beri perkiraan waktu dari hasil uji, bukan tebakan.
6. **Dengarkan yang ditandai.** Laporkan daftar adegan yang perlu didengar pengguna beserta alasannya.
7. Setelah disetujui, **simpan ke bank** supaya kalimat yang sama tidak dibuat lagi.

## Perintah

Dijalankan dari **folder proyek**; `ALAT` = folder `alat/` di skill ini. Skripnya tidak perlu disalin.

```
python ALAT/contoh_suara.py rekaman.wav 12.0 20.5 contoh/tenang.wav 0.22
python ALAT/dengung.py bersih contoh/tenang.wav contoh/tenang_bersih.wav
node ALAT/suara.mjs 1,4,9            # tanpa id = semua yang belum ada
BENIH=23,42 node ALAT/suara.mjs 4    # coba benih lain; percobaan lama ikut dibandingkan
node ALAT/gabung.mjs dengar_v1.m4a 1,4,9
node ALAT/suara.mjs bank 1,4,9       # sesudah disetujui
node ALAT/suara.mjs periksa 4        # rekaman asli atau hasil Kaggle
node ALAT/kaggle.mjs siap            # hanya menyiapkan, tidak mengunggah
```

Arti laporannya:

- `lolos`: kata, angka, dan bunyi cocok. Belum tentu enak didengar.
- `DENGAR`: ada kata, tempo, dengung, atau bunyi macet yang perlu didengar.
- `SALAH`: angka berbeda, kata hilang, atau lebih dari 10% kata berbeda. Kalau kesalahannya sama di dua benih, masalahnya ejaan: perbaiki `ucapan.json`.
- `bank`: diambil dari simpanan, tidak dibuat ulang.

## Format serah terima

Dipakai skill lain, termasuk `video-generate`. Jangan diubah tanpa menaikkan versi utama kedua skill.

| Arah | Berkas | Isi |
| --- | --- | --- |
| masuk | `narasi.json` | `[{ "id": "2a", "nada": "tenang", "teks": "..." }]`, kolom lain diabaikan |
| masuk | `ucapan.json` | `[{ "tulis": "AI", "ucap": "a i", "terdengar": ["ei ai"] }]` |
| keluar | `suara/mentah/<id>.wav` | mono, 16 bit |
| keluar | `suara/mentah/<id>_kata.json` | `[{ "word": "Ada", "start": 0.12, "end": 0.35 }]`, detik di WAV itu |
| keluar | `suara/tinjauan.json`, `suara/LOG.md` | hasil pemeriksaan dan catatan setiap percobaan |

## Laporan akhir

Sebutkan: jumlah adegan dan durasi, mesin dan setelan yang dipakai, yang lolos ukuran, yang harus didengar pengguna, dan yang belum bisa dinilai alat (mirip tidaknya, enak tidaknya).
