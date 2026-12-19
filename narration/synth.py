import re, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/tmp/tts/kokoro-v1.0.onnx", "/tmp/tts/voices-v1.0.bin")
SR = 24000
IPA = {'IAM': 'ˌaɪˌeɪˈɛm', 'AD': 'ˌeɪˈdiː'}
VOICE = sys.argv[1]; files = sys.argv[2:]
def phon(text):
    out = []
    for part in re.split(r'(\{[A-Z]+\})', text):
        m = re.fullmatch(r'\{([A-Z]+)\}', part)
        if m: out.append(IPA[m.group(1)])
        elif part.strip(): out.append(k.tokenizer.phonemize(part, 'en-us'))
    return ' '.join(out)
def say(text, speed):
    s, sr = k.create(phon(text), voice=VOICE, speed=speed, is_phonemes=True, sentence_pause=0.38, clause_pause=0.14)
    return s
def sil(sec): return np.zeros(int(SR*sec), dtype=np.float32)
for f in files:
    src = open(f).read().strip()
    paras = [p.strip() for p in re.split(r'\n\s*\n', src) if p.strip()]
    audio = [sil(0.4)]
    for i, p in enumerate(paras):
        if p == '[pause]':
            audio.append(sil(0.9)); continue
        pieces = re.split(r'\s*\[short\]\s*', p)
        for j, piece in enumerate(pieces):
            audio.append(say(piece, 0.88 if i == 0 else 0.94))
            if j < len(pieces)-1: audio.append(sil(0.75))
        audio.append(sil(1.0 if i == 0 else 0.6))
    a = np.concatenate(audio)
    out = f.replace('.txt', '.wav')
    sf.write(out, a, SR)
    print(out, round(len(a)/SR/60, 2), 'min', flush=True)
