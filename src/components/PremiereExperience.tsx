"use client";

import { useState } from "react";
import { ALBUM_PHOTOS, ARCHIVE_PHOTOS, CAST, assetPath } from "@/lib/content";
import { FilmPlayer } from "@/components/FilmPlayer";
import { Guestbook } from "@/components/Guestbook";
import { Lightbox, type LightboxPhoto } from "@/components/Lightbox";

export function PremiereExperience() {
  const [playSignal, setPlaySignal] = useState(0);
  const [lightbox, setLightbox] = useState<{ photos: readonly LightboxPhoto[]; index: number } | null>(
    null,
  );

  function watchPremiere() {
    document.getElementById("film")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setPlaySignal((value) => value + 1);
  }

  return (
    <div className="site-shell">
      <nav className="nav">
        <a className="nav-mark" href="#top">
          The Smith Family
        </a>
        <div className="nav-links">
          <a href="#film">Film</a>
          <a href="#starring">Starring</a>
          <a href="#years">Through the Years</a>
          <a href="#album">Album</a>
          <a href="#guestbook">Guestbook</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <img className="hero-image" src={assetPath("/stills/hero_opening.jpg")} alt="Peggy Smith, Memaw, on Christmas Eve" />
        <div className="hero-vignette" />
        <div className="hero-copy">
          <p className="eyebrow">THE SMITH FAMILY • DECEMBER 24, 2026</p>
          <h1>CHRISTMAS EVE</h1>
          <p className="hero-meta">4m 29s • 2:1 Widescreen • Family Documentary</p>
          <button className="gold-btn" type="button" onClick={watchPremiere}>
            Watch the Premiere
          </button>
        </div>
      </header>

      <section className="section" id="film">
        <div className="section-inner">
          <p className="section-kicker">The Premiere</p>
          <div className="hairline" />
          <h2>A 2:1 widescreen family documentary</h2>
          <p className="section-lead">
            Filmed on Christmas Eve, December 24, 2026. Press play and settle in.
          </p>
          <FilmPlayer autoPlaySignal={playSignal} />
        </div>
      </section>

      <section className="section" id="starring">
        <div className="section-inner">
          <p className="section-kicker">Starring</p>
          <div className="hairline" />
          <h2>The Smith Family</h2>
          <p className="section-lead">The people at the heart of this Christmas Eve.</p>
          <div className="cast-grid">
            {CAST.map((person) => (
              <article className="cast-card" key={person.name}>
                <img src={person.photo} alt={person.name} />
                <div className="cast-body">
                  <p className="cast-role">{person.role}</p>
                  <h3>{person.name}</h3>
                  <p className="cast-honorific">{person.honorific}</p>
                  <p>{person.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="years">
        <div className="section-inner">
          <p className="section-kicker">Through the Years</p>
          <div className="hairline" />
          <h2>Archival photographs</h2>
          <p className="section-lead">Three family portraits from earlier Christmases and earlier years.</p>
          <div className="archive-grid">
            {ARCHIVE_PHOTOS.map((photo, index) => (
              <button
                className="archive-card"
                type="button"
                key={photo.src}
                onClick={() => setLightbox({ photos: ARCHIVE_PHOTOS, index })}
              >
                <img src={photo.src} alt={photo.caption} />
                <div className="archive-body">
                  <h3>{photo.caption}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="album">
        <div className="section-inner">
          <p className="section-kicker">Christmas Eve 2026</p>
          <div className="hairline" />
          <h2>Photo album</h2>
          <p className="section-lead">
            Twenty photographs from the day. Open any picture to look closer, swipe through the album, or save a favorite.
          </p>
          <div className="album-grid">
            {ALBUM_PHOTOS.map((photo, index) => (
              <button
                className="album-card"
                type="button"
                key={photo.src}
                onClick={() => setLightbox({ photos: ALBUM_PHOTOS, index })}
              >
                <img src={photo.src} alt={photo.caption} />
                <div className="album-body">
                  <p>{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="guestbook">
        <div className="section-inner">
          <p className="section-kicker">After the film</p>
          <div className="hairline" />
          <h2>Family guestbook</h2>
          <Guestbook />
        </div>
      </section>

      <footer className="credits">
        <div className="credits-inner">
          <h2>Merry Christmas</h2>
          <p>THE SMITH FAMILY</p>
          <p>MERRY CHRISTMAS</p>
          <p>FILMED ON DECEMBER 24, 2026</p>
          <p>66 YEARS OF CHRISTMAS EVE</p>
          <p>IN HONOR OF BILL & PEGGY SMITH</p>
        </div>
      </footer>

      {lightbox ? (
        <Lightbox
          photos={lightbox.photos}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndex={(index) => setLightbox({ ...lightbox, index })}
        />
      ) : null}
    </div>
  );
}
