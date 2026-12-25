"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { assetPath } from "@/lib/content";

const PLAYLIST = assetPath("/video/playlist.m3u8");
const POSTER = assetPath("/stills/hero_opening.jpg");

export function FilmPlayer({ autoPlaySignal }: { autoPlaySignal: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState("Preparing the premiere…");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let cancelled = false;

    async function start() {
      if (!video) return;
      try {
        const probe = await fetch(PLAYLIST, { method: "GET", cache: "no-store" });
        if (!probe.ok) {
          if (!cancelled) setStatus("The premiere stream could not be loaded.");
          return;
        }
        if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = PLAYLIST;
        } else if (Hls.isSupported()) {
          hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
          });
          hls.loadSource(PLAYLIST);
          hls.attachMedia(video);
        } else {
          if (!cancelled) setStatus("This browser cannot play the premiere stream.");
          return;
        }
        if (!cancelled) setStatus("");
      } catch {
        if (!cancelled) setStatus("The premiere stream could not be loaded.");
      }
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
          poster={POSTER}
          controlsList="nodownload"
        />
        {status ? <div className="player-status">{status}</div> : null}
      </div>
    </div>
  );
}
