import React, {useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = {src: string; seconds: number};

const RATES = [1, 1.15, 1.3, 0.9];
const RATE_KEY = 'iam-narration-rate';

function fmt(t: number): string {
  const s = Math.max(0, Math.round(t || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * "Listen to this page" player. The recording is an English narration made
 * with a free open-source voice (Kokoro), so on Arabic pages the label says
 * it is in English. Only one player exists per page, and nothing moves on its
 * own, so there is no motion to switch off for reduced motion.
 */
export default function Narration({src, seconds}: Props) {
  const {i18n} = useDocusaurusContext();
  const ar = i18n.currentLocale === 'ar';
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [total, setTotal] = useState(seconds);
  const [rate, setRate] = useState(1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(RATE_KEY));
      if (RATES.includes(saved)) setRate(saved);
    } catch {
      /* storage can be blocked; the default speed is fine */
    }
  }, []);

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
  }, [rate]);

  const t = ar
    ? {
        title: 'استمع إلى هذه الصفحة',
        sub: `شرح صوتي بالإنجليزية بصوت ذكاء اصطناعي، ${Math.max(1, Math.round(seconds / 60))} دقائق تقريباً`,
        play: 'تشغيل الشرح الصوتي',
        pause: 'إيقاف الشرح الصوتي مؤقتاً',
        speed: 'سرعة التشغيل',
        seek: 'موضع التشغيل',
        error: 'تعذّر تشغيل الصوت في هذا المتصفح.',
      }
    : {
        title: 'Listen to this page',
        sub: `Read aloud by an AI voice, about ${Math.max(1, Math.round(seconds / 60))} min`,
        play: 'Play the narration',
        pause: 'Pause the narration',
        speed: 'Playback speed',
        seek: 'Position in the narration',
        error: 'This browser could not play the audio.',
      };

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.playbackRate = rate;
      a.play().catch(() => setFailed(true));
    } else {
      a.pause();
    }
  };

  const nextRate = () => {
    const r = RATES[(RATES.indexOf(rate) + 1) % RATES.length];
    setRate(r);
    try {
      window.localStorage.setItem(RATE_KEY, String(r));
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={`narration${playing ? ' is-playing' : ''}`} role="group" aria-label={t.title}>
      <button type="button" className="narration__play" onClick={toggle} aria-label={playing ? t.pause : t.play}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" /> : <path d="M7 4.5v15l13-7.5z" />}
        </svg>
      </button>
      <div className="narration__text">
        <span className="narration__title">{t.title}</span>
        <span className="narration__sub">{failed ? t.error : t.sub}</span>
      </div>
      <button type="button" className="narration__speed" onClick={nextRate} aria-label={t.speed}>
        {rate}×
      </button>
      <div className="narration__bar" dir="ltr">
        <span>{fmt(time)}</span>
        <input
          type="range"
          min={0}
          max={total}
          step={1}
          value={time}
          aria-label={t.seek}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (audio.current) audio.current.currentTime = v;
            setTime(v);
          }}
        />
        <span>{fmt(total)}</span>
      </div>
      <audio
        ref={audio}
        preload="none"
        src={src}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setTotal(e.currentTarget.duration || seconds);
          e.currentTarget.playbackRate = rate;
        }}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
