import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Music2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

const DEFAULT_SPOTIFY_LINK = "https://open.spotify.com/track/0JXXNGljqupsJaZsgSbMZV";
const DEFAULT_SPOTIFY_EMBED = {
  type: "track",
  url: "https://open.spotify.com/embed/track/0JXXNGljqupsJaZsgSbMZV?utm_source=generator",
};

export default function MusicPlayer({ open, onClose }) {
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);
  const [songUrl, setSongUrl] = useState("");
  const [songName, setSongName] = useState("");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [source, setSource] = useState("spotify");
  const [spotifyLink, setSpotifyLink] = useState(DEFAULT_SPOTIFY_LINK);
  const [spotifyEmbed, setSpotifyEmbed] = useState(DEFAULT_SPOTIFY_EMBED);
  const [spotifyError, setSpotifyError] = useState("");
  const [playbackError, setPlaybackError] = useState("");

  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    },
    [],
  );

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted, songUrl]);

  useEffect(() => {
    if (source === "spotify" && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [source]);

  const chooseSong = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = URL.createObjectURL(file);
    setSongUrl(objectUrlRef.current);
    setSongName(file.name);
    setSource("file");
    setPlaying(false);
    setPlaybackError("");
  };

  const loadSpotifyLink = (event) => {
    event.preventDefault();
    let url;

    try {
      url = new URL(spotifyLink);
    } catch {
      setSpotifyError("Paste a valid Spotify track, album, playlist, or episode link.");
      return;
    }

    if (url.protocol !== "https:" || url.hostname !== "open.spotify.com") {
      setSpotifyError("Use a standard link copied from open.spotify.com.");
      return;
    }

    const path = url.pathname.split("/").filter(Boolean);
    if (path[0]?.startsWith("intl-")) path.shift();
    if (path[0] === "embed") path.shift();

    const [type, id, ...extra] = path;
    if (
      !["track", "album", "playlist", "episode"].includes(type) ||
      !id ||
      !/^[A-Za-z0-9]+$/.test(id) ||
      extra.length > 0
    ) {
      setSpotifyError("That link isn't a supported Spotify track, album, playlist, or episode.");
      return;
    }

    setSpotifyEmbed({
      type,
      url: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`,
    });
    setSpotifyError("");
    setSource("spotify");
  };

  const togglePlayback = async () => {
    if (!songUrl || !audioRef.current) {
      fileInputRef.current?.click();
      return;
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setPlaying(true);
      setPlaybackError("");
    } catch {
      setPlaying(false);
      setPlaybackError("This file couldn't be played. Try choosing another audio file.");
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) audioRef.current.muted = nextMuted;
  };

  return (
      <motion.aside
        id="music-player"
        className="music-player"
        aria-label="Optional music player"
        aria-hidden={!open}
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          y: open ? 0 : 12,
          scale: open ? 1 : 0.97,
          visibility: open ? "visible" : "hidden",
        }}
        style={{ pointerEvents: open ? "auto" : "none" }}
        role="region"
      >
        <div className="player-top">
          <span className="player-icon"><Music2 size={16} /></span>
          <div>
            <strong>A little soundtrack</strong>
            <small>
              {source === "spotify"
                ? spotifyEmbed
                  ? `Spotify ${spotifyEmbed.type}`
                  : "Paste a Spotify link"
                : songName || "R&B is always a good idea"}
            </small>
          </div>
          <button className="player-close" type="button" aria-label="Close music player" onClick={onClose}><X size={17} /></button>
        </div>
        <div className="player-tabs" role="group" aria-label="Choose music source">
          <button
            type="button"
            className={source === "file" ? "player-tab player-tab-active" : "player-tab"}
            aria-pressed={source === "file"}
            onClick={() => setSource("file")}
          >
            My audio
          </button>
          <button
            type="button"
            className={source === "spotify" ? "player-tab player-tab-active" : "player-tab"}
            aria-pressed={source === "spotify"}
            onClick={() => setSource("spotify")}
          >
            Spotify
          </button>
        </div>
        {source === "file" ? (
          <>
            <div className="player-controls">
              <button type="button" className="player-play" onClick={togglePlayback} aria-label={playing ? "Pause music" : songUrl ? "Play music" : "Choose a song"}>
                {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
              </button>
              <button type="button" className="player-select" onClick={() => fileInputRef.current?.click()}>
                {songUrl ? "Choose another song" : "Choose a song"}
              </button>
              <button type="button" className="player-mute" onClick={toggleMute} aria-label={muted ? "Unmute music" : "Mute music"}>
                {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>
            </div>
            <p className="player-hint">{songUrl ? "Only plays when you press play." : "Pick an audio file from your device. Nothing plays automatically."}</p>
            {playbackError && <p className="player-error" role="alert">{playbackError}</p>}
            <input ref={fileInputRef} className="visually-hidden" type="file" accept="audio/*" onChange={chooseSong} aria-label="Choose an audio file" />
            {songUrl && <audio ref={audioRef} src={songUrl} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />}
          </>
        ) : (
          <form className="spotify-link-form" onSubmit={loadSpotifyLink}>
            <label htmlFor="spotify-link">Paste a Spotify share link</label>
            <div className="spotify-link-row">
              <input
                id="spotify-link"
                type="url"
                value={spotifyLink}
                onChange={(event) => setSpotifyLink(event.target.value)}
                placeholder="https://open.spotify.com/track/..."
                autoComplete="url"
                required
              />
              <button className="player-select" type="submit">Load</button>
            </div>
            <p className="player-hint">Press Play for the Spotify preview. Open Spotify for the full track; closing this panel will not stop playback.</p>
            {spotifyError && <p className="player-error" role="alert">{spotifyError}</p>}
            {spotifyEmbed && (
              <iframe
                className="spotify-embed"
                src={spotifyEmbed.url}
                title={`Spotify ${spotifyEmbed.type} player`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                style={{ height: spotifyEmbed.type === "track" || spotifyEmbed.type === "episode" ? 152 : 352 }}
              />
            )}
            {spotifyEmbed && (
              <a
                className="spotify-full-track"
                href={spotifyEmbed.url.replace("/embed/", "/").split("?")[0]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full track in Spotify
              </a>
            )}
          </form>
        )}
      </motion.aside>
  );
}
