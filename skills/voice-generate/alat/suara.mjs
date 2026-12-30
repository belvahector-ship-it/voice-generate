// node <skill>/alat/suara.mjs [id,id]     -> buat suara tiap adegan, transkrip ulang, periksa kata dan bunyi, ulang dengan benih lain bila perlu
// node <skill>/alat/suara.mjs periksa [id] -> hanya memeriksa: rekaman asli di suara/mentah/<id>.wav, atau hasil Kaggle yang sudah diambil
// node <skill>/alat/suara.mjs bank id,id  -> simpan yang sudah DISETUJUI pengguna ke bank ("bank" di suara.json); kalimat yang sama nanti tidak dibuat ulang
// BENIH=23,42 mencoba benih lain dan ikut membandingkan percobaan yang sudah ada.
// Hasil (format serah terima): suara/mentah/<id>.wav + suara/mentah/<id>_kata.json. Laporan: suara/tinjauan.json, suara/LOG.md.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { C, COBA, M, NARASI, baca, beda, catat, contoh, ffmpeg, kataBaku, kirim, lisan, mesin, pcm, python, sidik, tulis } from './umum.mjs';
const A = process.argv.slice(2), mode = ['periksa', 'bank'].includes(A[0]) ? A.shift() : 'buat', hanya = (A[0] || '').split(',').filter(Boolean), KAT = 'suara/tinjauan.json', DAF = COBA + '/daftar.json', T = baca(KAT, {}), D = baca(DAF, {}), BENIH = process.env.BENIH ? process.env.BENIH.split(',').map(Number) : C.benih;
const asing = hanya.filter(i => !NARASI.some(n => n.id === i)); if (asing.length) throw Error('tidak ada di narasi.json: ' + asing); const K = NARASI.filter(n => n.teks && (!hanya.length || hanya.includes(n.id))); if (!K.length) throw Error('narasi.json kosong atau tidak ada di folder ini'); fs.mkdirSync(COBA, { recursive: true });
const salin = (a, b) => { for (const e of ['.wav', '_kata.json']) fs.copyFileSync(a + e, b + e); };
async function dengar(f) { await mesin(); const F = new FormData(); F.set('file', new Blob([fs.readFileSync(f)]), 'a.wav'); F.set('language', C.kodeBahasa); F.set('model', 'whisper-1'); F.set('response_format', 'verbose_json'); F.append('timestamp_granularities[]', 'word'); const j = JSON.parse(await kirim('/v1/audio/transcriptions', F)); fs.writeFileSync(f.replace(/\.wav$/, '_kata.json'), JSON.stringify(j.words || [])); return (j.text || '').trim(); }
async function buat(n, benih, f) { await mesin(); const c = contoh(n), F = new FormData(); for (const [k, v] of Object.entries({ text: lisan(n.teks), language: C.bahasa, num_step: C.langkah, seed: benih, engine: C.mesin, speed: C.laju, ref_text: c.teks })) F.set(k, String(v)); F.set('ref_audio', new Blob([fs.readFileSync(c.rekaman)], { type: 'audio/wav' }), 'contoh.wav'); fs.writeFileSync(f, await kirim('/generate', F)); }
const ANGKA = new Set('nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas belas puluh ratus ribu juta miliar seribu seratus koma'.split(' '));
async function tinjau(n, f) {
  const terdengar = await dengar(f), a = kataBaku(n.teks), b = kataBaku(terdengar), g = beda(a, b), x = pcm(f), detik = x.length / 24000, laju = Math.round((a.length / detik) * 60), salah = [], cek = [], num = z => z.filter(w => ANGKA.has(w)).join(' ');
  if (!terdengar) salah.push('transkrip kosong'); if (num(a) !== num(b)) salah.push('angka berbeda'); if (g.some(q => !q.b.length)) salah.push('kata hilang');
  const p = g.reduce((s, q) => s + Math.max(q.a.length, q.b.length), 0) / a.length; if (p > 0.1) salah.push(`kata berbeda ${Math.round(p * 100)}%`); else if (g.length) cek.push('kata perlu didengar');
  // Transkrip tidak menangkap bunyi rusak, jadi bunyinya diukur sendiri.
  const u = JSON.parse(python('macet.py', 'json', f)), h = JSON.parse(python('dengung.py', 'json', f)); if (u.length) cek.push('bunyi macet di detik ' + u.map(q => q[0]).join(', ')); if (h.lama > 0.3) cek.push(`dengung di jeda ${h.lama} dtk`);
  if (laju > 175 || laju < 75) cek.push(`tempo ${laju} kata/menit`); let klip = 0; for (const v of x) if (Math.abs(v) > 0.995) klip++; if (klip > 5) cek.push('suara pecah');
  return { detik: +detik.toFixed(2), laju, beda: g.map(q => `${q.a.join(' ') || '(tambahan)'} → ${q.b.join(' ') || '(hilang)'}`), terdengar, salah, cek };
}
const nilai = r => r.salah.length * 100 + r.cek.filter(c => c.startsWith('bunyi macet')).length * 50 + r.beda.length * 5 + r.cek.length;
/** Samakan tempo (paling banyak 1,2x, tidak pernah memperlambat) dan bersihkan dengung di jeda. Panjang jeda tetap, jadi waktu tiap kata tetap benar. */
function rapikan(id, teks) {
  const f = `${M}/${id}.wav`, kf = `${M}/${id}_kata.json`, x = pcm(f).length / 24000, h = JSON.parse(python('dengung.py', 'json', f)), v = (teks.toLowerCase().match(/[aiueo]+/g) || []).length / Math.max(0.5, x - h.jeda), t = C.sukuPerDetik ? Math.min(1.2, Math.max(1, C.sukuPerDetik / v)) : 1;
  if (t > 1.005) { const s = f + '.tmp.wav'; execFileSync(ffmpeg(), ['-v', 'error', '-y', '-i', f, '-af', `atempo=${t.toFixed(4)}`, '-c:a', 'pcm_s16le', s]); fs.renameSync(s, f); const q = x / (pcm(f).length / 24000); fs.writeFileSync(kf, JSON.stringify(baca(kf, []).map(w => ({ ...w, start: +(w.start / q).toFixed(3), end: +(w.end / q).toFixed(3) })))); }
  if (h.lama) python('dengung.py', 'bersih', f, f); return +t.toFixed(2);
}
if (mode === 'bank') { if (!C.bank) throw Error('Isi "bank" di suara.json dengan folder di luar repo mana pun.'); if (!hanya.length) throw Error('Sebutkan id yang disetujui pengguna.'); fs.mkdirSync(C.bank, { recursive: true });
  for (const n of K) { const r = T[n.id], s = sidik(n); if (r?.sidik !== s) throw Error(n.id + ': suara ini tidak cocok lagi dengan naskah atau contohnya; buat ulang dulu'); salin(`${M}/${n.id}`, path.join(C.bank, s)); tulis(path.join(C.bank, s + '.json'), { teks: n.teks, nada: contoh(n).nada, ...r }); } catat('Masuk bank: ' + hanya, C.bank); console.log('tersimpan', K.length); process.exit(0); }
let buruk = 0;
for (const n of K) { const jadi = `${M}/${n.id}`, t0 = Date.now(); try {
  if (mode === 'periksa' && !Object.values(D).some(d => d.id === n.id)) { if (!fs.existsSync(jadi + '.wav')) { console.log('BELUM ADA', jadi + '.wav'); buruk++; continue; } T[n.id] = { ...(await tinjau(n, jadi + '.wav')), benih: 'rekaman' }; }
  else {
    const s = sidik(n); if (mode === 'buat' && !process.env.BENIH && T[n.id]?.sidik === s && fs.existsSync(jadi + '.wav')) continue;
    const b = C.bank && path.join(C.bank, s); if (b && !process.env.BENIH && fs.existsSync(b + '.wav')) { salin(b, jadi); T[n.id] = { ...baca(b + '.json'), sidik: s, asal: 'bank' }; tulis(KAT, T); console.log('bank   ', n.id); continue; }
    const P = [], ada = Object.entries(D).filter(([, d]) => d.id === n.id && d.sidik === s && fs.existsSync(`${COBA}/${d.berkas}`)).map(([, d]) => d);
    for (const d of [...ada, ...(mode === 'buat' ? BENIH.filter(b => !ada.some(d => d.benih === b)).map(benih => ({ benih, id: n.id, sidik: s, berkas: `${n.id}_${benih}.wav`, mesin: C.mesin })) : [])]) {
      const f = `${COBA}/${d.berkas}`; if (!ada.includes(d)) { if (P.some(p => !nilai(p)) || (P.length > 1 && P.every(p => p.beda.length && p.beda.join() === P[0].beda.join()))) break; await buat(n, d.benih, f); D[d.berkas] = d; tulis(DAF, D); } // salah yang sama dua kali = masalah ejaan, bukan benih
      if (!d.tinjauan) { d.tinjauan = await tinjau(n, f); tulis(DAF, D); } P.push({ ...d.tinjauan, benih: d.benih, berkas: d.berkas, mesin: d.mesin }); }
    if (!P.length) { console.log('BELUM ADA percobaan yang cocok untuk', n.id); buruk++; continue; }
    const r = P.reduce((x, y) => (nilai(y) < nilai(x) ? y : x)); salin(`${COBA}/${r.berkas.replace(/\.wav$/, '')}`, jadi); T[n.id] = { ...r, percobaan: P.length, sidik: s, nada: contoh(n).nada, tempo: rapikan(n.id, lisan(n.teks)) }; T[n.id].detik = +(pcm(jadi + '.wav').length / 24000).toFixed(2);
  }
  const r = T[n.id], st = r.salah.length ? 'SALAH ' : r.cek.length ? 'DENGAR' : 'lolos ', ket = [...r.salah, ...r.cek, ...r.beda].join('; '); tulis(KAT, T); catat(`${n.id} benih ${r.benih}`, `${st.trim()} ${r.detik} dtk, proses ${Math.round((Date.now() - t0) / 1000)} dtk ${ket}`); console.log(st, n.id, r.nada || '', r.detik + ' dtk', r.laju + ' kpm', `proses ${Math.round((Date.now() - t0) / 1000)} dtk`, ket); if (r.salah.length) buruk++;
} catch (e) { buruk++; catat(n.id + ' GAGAL', e.message); console.log('GAGAL', n.id, e.message.slice(0, 300)); } }
console.log(buruk ? `SELESAI, ${buruk} adegan perlu diperbaiki` : 'SELESAI'); process.exitCode = buruk ? 1 : 0;
