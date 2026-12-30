# voice-generate

Skill untuk [Claude Code](https://claude.com/claude-code) yang membuat narasi dari naskah dengan meniru **suara pemakainya sendiri**: tidak monoton, diperiksa otomatis, dan bisa dijalankan di komputer atau GPU Kaggle.

*A Claude Code plugin (in Indonesian) for script-to-narration with your own cloned voice: three recorded tones, local or Kaggle GPU, automatic word and artefact checks.*

**Tidak ada rekaman suara atau bobot model di repo ini.** Tiru suara hanya dengan izin pemiliknya, dan beri label "suara sintetis (AI)".

## Isinya

| Bagian | Kegunaan |
| --- | --- |
| [Alur dan perintah](skills/voice-generate/SKILL.md) | Dari naskah sampai suara jadi, dan format serah terimanya |
| [Rekaman dan tiga nada](skills/voice-generate/references/rekaman-dan-nada.md) | Cara merekam contoh supaya narasinya hidup, setelan yang terbukti |
| [Model dan mesin](skills/voice-generate/references/model-dan-mesin.md) | Model yang dipakai, versi, ukuran, lisensi, dan kecepatan terukur |
| [Jalur Kaggle](skills/voice-generate/references/kaggle.md) | GPU awan dengan dataset dan notebook privat |
| [Memeriksa dan mengulang](skills/voice-generate/references/periksa-dan-ulang.md) | Salah baca, dengung, bunyi macet, bank suara |
| [Alat](skills/voice-generate/alat) | Skrip pembuatan, pemeriksaan, pembersihan, dan penggabungan |

## Memasang

Di Claude Code:

```
/plugin marketplace add belvahector-ship-it/voice-generate
```

```
/plugin install voice-generate@voice-generate
```

Lalu minta saja, misalnya: "buatkan narasi dari naskah ini pakai suara saya". Untuk video bernarasi, pasang lewat pemandunya: [video-animasi-kode](https://github.com/belvahector-ship-it/video-animasi-kode).

## Alat, bahan, dan lisensinya

Tidak satu pun disertakan di repo. Periksa lagi lisensinya di sumbernya sebelum dipakai.

| Alat | Dipakai untuk | Lisensi |
| --- | --- | --- |
| [Claude Code](https://claude.com/claude-code) | menjalankan alur ini | layanan Anthropic, butuh akun |
| [Node.js](https://nodejs.org) | menjalankan skrip | MIT |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | tempo dan penggabungan suara | LGPL 2.1+; menjadi GPL pada sebagian build |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | suara tiruan lokal | AGPL-3.0 |
| [OmniVoice](https://github.com/k2-fsa/OmniVoice) | model suara asal | kode Apache-2.0; **bobot model CC BY-NC, nonkomersial** |
| [OmniVoice-GGUF](https://huggingface.co/Serveurperso/OmniVoice-GGUF) **Q8** (`omnivoice-base-Q8_0.gguf`, sekitar 945 MB) | versi ringkas OmniVoice yang dipakai untuk kloning suara | **CC BY-NC 4.0, nonkomersial** |
| Python dengan [NumPy](https://github.com/numpy/numpy) | mengukur nada, dengung, dan bunyi macet | BSD-3-Clause |
| [Kaggle CLI](https://github.com/Kaggle/kaggle-api) | jalur GPU awan (opsional) | Apache-2.0 |

Bobot modelnya **nonkomersial**. Jangan dipakai untuk promosi usaha atau konten yang dimonetisasi.

## Pernah diuji di

- Intel Core i3-10105F, RAM 16 GB, AMD Radeon RX 580
- Windows 11 Pro, Node.js 26
- Claude Code 2.1.354, terutama dengan Claude Opus 5.6
- Kaggle: GPU Tesla T4

Angka kecepatannya ada di [Model dan mesin](skills/voice-generate/references/model-dan-mesin.md). Ini catatan pengalaman pribadi, bukan jaminan, sertifikasi, atau dukungan resmi dari Anthropic. Di perangkat lain hasilnya bisa berbeda.

## Terima kasih

Kepada para pembuat OmniVoice, OmniVoice-GGUF, VoiceStudio, Whisper, faster-whisper, dan FFmpeg. Proyek ini tidak berafiliasi dengan proyek-proyek tersebut.

## Lisensi

[Apache-2.0](LICENSE) untuk skrip dan dokumennya.
