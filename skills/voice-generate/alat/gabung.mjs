// node <skill>/alat/gabung.mjs keluar.m4a [id,id]  -> satu berkas narasi berurutan (jeda 0,9 detik, -16 LUFS). Untuk contoh dengar, podcast, atau narasi tanpa video. JEDA=1.1 mengubah jedanya.
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import { M, NARASI, catat, ffmpeg } from './umum.mjs';
const [, , jadi, ids] = process.argv; if (!/\.(m4a|mp3|wav)$/.test(jadi || '')) throw Error('Tulis nama hasil .m4a, .mp3, atau .wav'); if (fs.existsSync(jadi)) throw Error(jadi + ' sudah ada; pakai nama baru.');
const K = ids ? ids.split(',') : NARASI.filter(n => n.teks).map(n => n.id), jeda = +(process.env.JEDA || 0.9), kurang = K.filter(i => !fs.existsSync(`${M}/${i}.wav`)); if (kurang.length) throw Error('belum ada suara: ' + kurang);
const FF = ffmpeg(), jalan = a => { const r = spawnSync(FF, ['-hide_banner', '-y', ...a], { encoding: 'utf8', maxBuffer: 1e8 }); if (r.status) throw Error(r.stderr.slice(-900)); return r.stderr; };
// Tiap adegan disamakan dulu kerasnya, baru digabung.
const f = K.map((_, i) => `[${i}:a]aformat=channel_layouts=mono,loudnorm=I=-16:TP=-3:LRA=11,aresample=48000${i < K.length - 1 ? `,apad=pad_dur=${jeda}` : ''}[a${i}];`).join('') + K.map((_, i) => `[a${i}]`).join('') + `concat=n=${K.length}:v=0:a=1[o]`;
jalan([...K.flatMap(i => ['-i', `${M}/${i}.wav`]), '-filter_complex', f, '-map', '[o]', ...(jadi.endsWith('.wav') ? ['-c:a', 'pcm_s16le'] : ['-b:a', '160k']), jadi]);
const L = jalan(['-i', jadi, '-af', 'ebur128=peak=true', '-f', 'null', '-']), a = L.slice(L.lastIndexOf('Summary')), h = `${K.length} adegan, ${a.match(/I:\s+(\S+)/)?.[1]} LUFS, puncak ${a.match(/Peak:\s+(\S+)/)?.[1]} dBTP`; catat('Gabung ' + jadi, h); console.log(jadi, h);
