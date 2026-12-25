"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

const SOURCES = ["/video/playlist.m3u8", "/__cursor/assets/video/playlist.m3u8"];

export function FilmPlayer({ autoPlaySignal }: { autoPlaySignal: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState("Preparing the premiere…");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let cancelled = false;

    async function attach(src: string) {
      if (!video) return false;
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src;
        return true;
      }
      if (Hls.isSupported()) {
        hls?.destroy();
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: false,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        return true;
      }
      return false;
    }

    async function start() {
      for (const src of SOURCES) {
        try {
          const probe = await fetch(src, { method: "GET", cache: "no-store" });
          if (!probe.ok) continue;
          const ok = await attach(src);
          if (!ok) {
            setStatus("This browser cannot play the premiere stream.");
            return;
          }
          if (!cancelled) setStatus("");
          return;
        } catch {
          continue;
        }
      }
      if (!cancelled) setStatus("The premiere stream could not be loaded.");
    }

    void start();

    return () => {
      cancelled = true;
      hls?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!autoPlaySignal) return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => undefined);
  }, [autoPlaySignal]);

  return (
    <div className="player-wrap">
      <div className="player-frame">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster="/stills/hero_opening.jpg"
          controlsList="nodownload"
        />
        {status ? <div className="player-status">{status}</div> : null}
      </div>
    </div>
  );
}
