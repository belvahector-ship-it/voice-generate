# Model dan mesin

Catatan apa adanya dari pemakaian nyata, 30 Desember 2026. Tidak ada bobot model di repo ini; semuanya diunduh dari sumbernya.

## Model yang dipakai

| Peran | Model | Versi dan ukuran | Lisensi |
| --- | --- | --- | --- |
| Suara, di komputer | [OmniVoice-GGUF](https://huggingface.co/Serveurperso/OmniVoice-GGUF), mesin `omnivoice-gguf` | `omnivoice-base-Q8_0.gguf`, sekitar 945 MB | CC BY-NC 4.0 |
| Suara, di Kaggle | [k2-fsa/OmniVoice](https://huggingface.co/k2-fsa/OmniVoice), paket `omnivoice` 0.2.1 | float16, PyTorch 2.11.0 (CUDA 13.0) | kode Apache-2.0, bobot CC BY-NC |
| Transkripsi untuk memeriksa kata | [faster-whisper-large-v3-turbo-ct2](https://huggingface.co/deepdml/faster-whisper-large-v3-turbo-ct2) | bawaan VoiceStudio | lihat halaman modelnya |
| Aplikasi lokal | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 0.6.3 | AGPL-3.0 |

Pilihan ukuran OmniVoice-GGUF di VoiceStudio: Q4_K_M (659 MB), **Q8_0 (945 MB, yang dipakai)**, BF16 (1,6 GB), F32 (3,2 GB). Selain Q8_0 belum diuji.

**Bobotnya nonkomersial.** Pembuatnya menyebut sebabnya: data latihnya. Lisensi kode Apache-2.0 tidak mengubah hal itu.

## Setelan yang dipakai

`num_step` 32, `speed` 1,15, bahasa `Indonesian`, benih 7 lalu 11, satu contoh suara per nada. Benih lain yang pernah menolong: 23 dan 42. Jangan berharap benih yang sama memberi suara identik di komputer dan di Kaggle; modelnya sama, mesinnya berbeda.

## Kecepatan terukur

| Mesin | Contoh suara | Audio jadi | Waktu proses |
| --- | --- | --- | --- |
| Radeon RX 580 (Vulkan), Q8_0 | 20,8 detik | 17,2 detik | 89 detik |
| Radeon RX 580 (Vulkan), Q8_0 | 20,8 detik | 5,9 detik | 52 detik |
| Radeon RX 580 (Vulkan), Q8_0 | **7,4 detik** | 5,6-5,8 detik | **24 detik** |
| Tesla T4 (Kaggle), float16 | 17-21 detik | 8-21 detik | 4,9-8,4 detik |
| Tesla T4 (Kaggle), float16 | 7-10 detik | 8-21 detik | 3,4-6,8 detik |

Transkripsi untuk pemeriksaan menambah sekitar 15-30 detik per percobaan di Core i3-10105F. Suara pertama setelah mesin menyala lebih lama karena model dimuat dulu.

Contoh suara ikut dihitung setiap kali membuat suara, jadi contoh yang pendek mempercepat: pada kalimat yang sama, sekitar dua kali lebih cepat di RX 580 (satu kalimat diuji). Pembuat model menganjurkan 3-10 detik.

## Memakai GPU di komputer

- **Kartu AMD bisa dipakai** lewat Vulkan, tidak perlu CUDA.
- Tulisan `device: cpu` di `/health` VoiceStudio hanya menyangkut PyTorch, bukan mesin GGUF. Untuk memastikan, buka `http://127.0.0.1:3900/engines/omnivoice-gguf/quants` dan lihat `hardware.backend` serta `gpu_name`. Jangan menyebut perangkatnya sebelum mengecek ini.
- Kartu lama tanpa hitungan fp16 di Vulkan tetap jalan, tetapi lambat.

## VoiceStudio

- API lokal di `http://127.0.0.1:3900`. Yang dipakai: `/health`, `/generate`, `/v1/audio/transcriptions`.
- Mode latarnya menutup diri setelah sekitar 10 menit menganggur. Isi `"aplikasi"` di `suara.json` dengan lokasi `VoiceStudio.exe` supaya dinyalakan lagi otomatis (Windows).
- Jangan menghentikannya; mungkin sedang dipakai pengguna.
- Pasang hanya dengan izin pengguna. Tanpa VoiceStudio masih ada dua jalan: Kaggle, atau rekaman pengguna sendiri. Pemeriksaan kata tetap membutuhkan VoiceStudio.
- Minta transkripsi saat mesin tidak sedang membuat suara; bila bersamaan pernah melewati batas waktu.

## Model lain

Alat di sini memanggil API VoiceStudio, jadi mesin lain di aplikasi itu bisa dicoba dengan mengganti `mesin` di `suara.json`. Belum ada yang diuji. Uji satu kalimat per nada, catat angkanya di tabel atas, dan minta pengguna membandingkan dengan telinganya sebelum berpindah.
