"""Turns scripts/NNN.txt into pod/NNN.mp3 with free voices (Supertonic). python3 tools/tts.py 45 46"""
import sys,os,subprocess,numpy as np
from supertonic import TTS
k=TTS();V={'A':k.get_voice_style('M1'),'B':k.get_voice_style('F1')};R=k.sample_rate;os.makedirs('out',exist_ok=True)
for n in map(int,sys.argv[1:]):
    P=[]
    for l in open(f'scripts/{n:03d}.txt').read().strip().split('\n'):
        w,t=l.split(': ',1)
        if t=='(pause)':P.append(np.zeros(R*6,dtype=np.float32));continue
        a,_=k.synthesize(t.replace('n8n','n eight n').replace('Kroverly','Croverly'),voice_style=V[w],total_steps=6,speed=.95,lang='en')
        P+=[np.ravel(a).astype(np.float32),np.zeros(int(R*.4),dtype=np.float32)]
    x=np.concatenate(P)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af','loudnorm=I=-17:TP=-2:LRA=9','-ar','24000','-b:a','32k',f'out/{n:03d}.mp3'],input=x.tobytes(),check=True)
    print(n,round(len(x)/R/60,1),'min',flush=True)
