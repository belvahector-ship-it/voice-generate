# Dijalankan di Kaggle (GPU T4), disiapkan oleh kaggle.mjs. Membaca tugas.json dan <nada>.wav dari dataset privat.
import subprocess,sys,time,json,glob,os,inspect
t0=time.time();log=lambda *a:print(f'[{time.time()-t0:6.1f}]',*a,flush=True)
subprocess.run([sys.executable,'-m','pip','install','-q','omnivoice==0.2.1'],check=True)
import torch,soundfile as sf,numpy as np
log('torch',torch.__version__,torch.cuda.device_count(),torch.cuda.get_device_name(0))
D=os.path.dirname(glob.glob('/kaggle/input/**/tugas.json',recursive=True)[0]);J=json.load(open(D+'/tugas.json',encoding='utf8'))
from omnivoice import OmniVoice
m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map='cuda:0',dtype=torch.float16);log('model siap',inspect.signature(m.generate))
hz=getattr(m,'sampling_rate',24000);H=[]
for t in J['tugas']:
    for b in J['benih']:
        torch.manual_seed(b);torch.cuda.manual_seed_all(b);k=t['nada'];t1=time.time()
        try:
            a=m.generate(text=t['teks'],language=J['bahasa'],ref_audio=f'{D}/{k}.wav',ref_text=J['ref'][k],num_step=J['langkah'],speed=J['laju'])[0]
            a=np.asarray(a.cpu() if hasattr(a,'cpu') else a,dtype=np.float32).squeeze();n=f"{t['id']}_{b}.wav";sf.write('/kaggle/working/'+n,a,hz,subtype='PCM_16');H.append({'berkas':n,'id':t['id'],'benih':b,'sidik':t['sidik'],'detik':round(len(a)/hz,2),'buat':round(time.time()-t1,2)});log(H[-1])
        except Exception as e:log('GAGAL',t['id'],b,repr(e)[:400])
json.dump({'hasil':H,'total':round(time.time()-t0,1),'gpu':torch.cuda.get_device_name(0)},open('/kaggle/working/hasil.json','w'));log('SELESAI')
