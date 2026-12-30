# Rekaman contoh dan tiga nada

Mesin meniru warna suara **dan** lagu bicaranya. Contoh yang berisi angka dibaca pelan menghasilkan narasi yang terdengar seperti mendikte, walau suaranya bersih.

## Rumus tiga nada

Satu contoh untuk seluruh naskah menghasilkan narasi satu nada. Pakai **satu contoh per nada**, lalu pilih nadanya per adegan. Rumus ini dinilai "mantap" oleh pengguna dan dipakai di tiga video penuh.

| Nada | Bayangkan sedang | Pakai untuk |
| --- | --- | --- |
| penasaran | membocorkan rahasia ke teman | pembuka, pertanyaan, jebakan |
| tenang | menjelaskan ke adik | cara kerja, kode, definisi |
| tegas | mengumumkan hasil mengejutkan | putusan, kejutan, kesimpulan |

## Langkah

1. **Naskah rekam:** kirim [naskah-rekam-nada.html](naskah-rekam-nada.html). Orang awam tidak paham panah naik turun; yang mudah diikuti adalah letak kata (tinggi dibaca tinggi), situasi yang dibayangkan, dan patokan "satu, dua, tiga.". Isinya sengaja bukan isi narasi yang akan dibuat.
2. **Potong per nada** dengan `contoh_suara.py`. Jeda paling lama 0,32 detik (0,22 untuk tenang): mesin meniru jeda dan tempo contoh, jadi contoh yang tersendat menghasilkan narasi tersendat.
3. **Panjang 3-10 detik**, berisi kalimat utuh. Ini anjuran pembuat model: contoh yang lebih panjang memperlambat dan bisa menurunkan mutu. Contoh 17-21 detik juga berhasil dipakai, jadi yang sudah disukai pengguna tidak wajib diganti.
4. **Bersihkan dengungnya** dengan `dengung.py bersih`. Dengung pelan di jeda contoh ikut ditiru ke seluruh narasi.
5. **Ukur:** rentang nada contoh sebaiknya 13 semiton ke atas. Contoh lama 12,2 menghasilkan narasi 12,1-12,8; contoh baru 13,3-14,8 menghasilkan 13,8-14,6 pada lima adegan yang sama.
6. **Teks contoh** di `suara.json` ditulis persis seperti yang terucap, lengkap dengan tanda bacanya, dan hanya untuk bagian yang dipotong.
7. **Uji satu kalimat per nada**, pilih yang memuat pertanyaan, nama, dan istilah sulit. Biarkan pengguna memilih; ukuran otomatis tidak bisa menilai kemiripan.

Punya beberapa calon contoh? Buat kalimat yang sama dengan tiap calon, lalu kirim sebagai A, B, C.

## Setelan yang terbukti

| Setelan | Nilai | Catatan |
| --- | --- | --- |
| langkah | 32 | |
| laju | 1,15 | lebih rendah terdengar lambat |
| tempo antaradegan (`sukuPerDetik`) | 5,3 suku kata per detik, paling banyak 1,2 kali | hanya mempercepat; isi 0 untuk mematikan |
| jeda antaradegan | 0,9-1,1 detik | |
| keras suara akhir | -16 LUFS | |

Perkiraan panjang: suara tiruan berbahasa Indonesia berjalan sekitar 100-130 kata per menit. Nada yang lebih hidup sekitar 12% lebih panjang daripada satu nada.

## Yang sudah dicoba dan tidak berguna

Menggeser nada per kata sesudah suara jadi, lewat tanda di naskah. Pendengarnya tidak menemukan perbedaan berarti, sedangkan durasinya bertambah sekitar 10%. Jangan dibangun lagi kecuali diminta.
