type PlaybackControls = {
  toggle: () => void;
  previous: () => void;
  next: () => void;
};

class NowPlaying {
  track = $state<{ title: string; artist: string; artwork?: string; playing: boolean } | null>(null);
  controls = $state<PlaybackControls | null>(null);
}

export const nowPlaying = new NowPlaying();
