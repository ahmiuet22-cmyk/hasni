// Audio manager for Happy Birthday song across Intro and Site
let globalAudio: HTMLAudioElement | null = null;
let listeners: Array<(playing: boolean) => void> = [];

export function getAudio(): HTMLAudioElement {
  if (!globalAudio) {
    globalAudio = new Audio('/assets/audio/happy-birthday.mp3');
    globalAudio.loop = true;
    globalAudio.volume = 0.8;
    globalAudio.onplay = () => notify(true);
    globalAudio.onpause = () => notify(false);
    globalAudio.onended = () => notify(false);
  }
  return globalAudio;
}

export function playBirthdaySong(): Promise<void> {
  const audio = getAudio();
  return audio
    .play()
    .then(() => notify(true))
    .catch((e) => {
      console.warn('Audio playback prevented:', e);
    });
}

export function pauseBirthdaySong(): void {
  if (globalAudio) {
    globalAudio.pause();
    notify(false);
  }
}

export function toggleBirthdaySong(): void {
  const audio = getAudio();
  if (audio.paused) {
    playBirthdaySong();
  } else {
    pauseBirthdaySong();
  }
}

export function isSongPlaying(): boolean {
  return globalAudio ? !globalAudio.paused : false;
}

export function subscribeAudio(listener: (playing: boolean) => void): () => void {
  listeners.push(listener);
  listener(isSongPlaying());
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function notify(state: boolean) {
  listeners.forEach((l) => l(state));
}
