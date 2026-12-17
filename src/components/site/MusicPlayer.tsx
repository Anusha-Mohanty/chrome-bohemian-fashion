import { Pause, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const TRACKS = [
  { title: "WESTSIDE '96", src: "/audio/westside-96.mp3" },
  { title: "RAGE BELLS", src: "/audio/rage-bells.mp3" },
  { title: "CHROME DRIP", src: "/audio/chrome-drip.mp3" },
  { title: "NEON STATIC", src: "/audio/neon-static.mp3" },
  { title: "AFTER HOURS, 12TH MAIN", src: "/audio/after-hours-12th-main.mp3" },
] as const;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantPlay = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const track = TRACKS[index] ?? TRACKS[0];

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch(() => {
      wantPlay.current = false;
      setPlaying(false);
    });
  }, []);

  // When the track changes, keep playing if the visitor had it playing.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    setProgress(0);
    if (wantPlay.current) {
      audio.load();
      start();
    }
  }, [index, start]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      wantPlay.current = true;
      start();
    } else {
      wantPlay.current = false;
      audio.pause();
    }
  };

  const next = () => setIndex((i) => (i + 1) % TRACKS.length);

  return (
    <div
      role="region"
      aria-label="Store radio"
      className="chrome-edge fixed right-3 bottom-3 z-50 w-[min(17rem,calc(100vw-1.5rem))] overflow-hidden rounded-full shadow-(--shadow-chrome) backdrop-blur-md sm:right-5 sm:bottom-5"
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={next}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          setProgress(a.duration ? a.currentTime / a.duration : 0);
        }}
      />
      <div className="flex items-center gap-2.5 py-1.5 pr-3 pl-1.5">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          className={cn(
            "chrome-surface grid size-10 shrink-0 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95",
            playing && "shadow-(--glow-volt)",
          )}
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
        </button>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[9px] tracking-[0.25em] text-volt uppercase">
            {playing ? "Now playing" : "Store radio"}
          </p>
          <p className="truncate font-mono text-[11px] font-bold tracking-wider text-foreground">
            {track.title}
          </p>
        </div>

        <div className="flex h-4 shrink-0 items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn("h-full w-[2px] bg-volt", playing ? "animate-eq" : "scale-y-25")}
              style={{ animationDelay: `${i * 120}ms`, transformOrigin: "bottom" }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next track"
          className="shrink-0 text-chrome transition-colors hover:text-volt"
        >
          <SkipForward className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute music" : "Mute music"}
          className="shrink-0 text-chrome transition-colors hover:text-volt"
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-border">
        <div className="h-full bg-volt" style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
}
