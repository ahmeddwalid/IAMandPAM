# Page narration

Scripts and the recording tool behind the "Listen to this page" players.

- `scripts/*.txt`: one script per page, written to be heard. `[pause]` is a longer gap, `[short]` a brief one, and `{IAM}` / `{AD}` are read from fixed phonemes. Some words are respelled on purpose (for example "skim" for SCIM, "pixie" for PKCE, "Kur-burr-oss" for Kerberos) so the voice says them the way people do.
- `synth.py`: records scripts with Kokoro v1.0 (ONNX model files from the kokoro-onnx GitHub release), voice `af_heart`. Run `python synth.py af_heart scripts/saml.txt`.
- Encode: `ffmpeg -i saml.wav -af "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=9,afade=t=in:d=0.2" -ar 24000 -ac 1 -c:a libmp3lame -b:a 48k ../static/audio/narration/saml.mp3`
- Then add or update the page's line in `src/data/narration.ts` with its length in seconds.
