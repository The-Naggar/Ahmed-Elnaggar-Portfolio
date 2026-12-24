// Shish wooden shutter sound manager synchronized with user sound preference

class ShishSoundManager {
  private openAudio: HTMLAudioElement | null = null;
  private closeAudio: HTMLAudioElement | null = null;
  private initialized = false;
  private enabled = false;

  private init() {
    if (this.initialized || typeof window === "undefined") return;
    try {
      this.openAudio = new Audio("/sounds/shish_open.mp3");
      this.openAudio.volume = 0.42;
      this.openAudio.preload = "auto";

      this.closeAudio = new Audio("/sounds/shish_close.mp3");
      this.closeAudio.volume = 0.42;
      this.closeAudio.preload = "auto";
      this.initialized = true;
    } catch {
      // Audio unsupported
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (enabled) {
      this.init();
    } else {
      this.stopAll();
    }
  }

  /** Call synchronously inside a user tap handler to unlock iOS Safari audio */
  unlock() {
    this.init();
    if (!this.openAudio) return;
    try {
      const prevVol = this.openAudio.volume;
      this.openAudio.volume = 0;
      const p = this.openAudio.play();
      if (p) {
        p.then(() => {
          if (this.openAudio) {
            this.openAudio.pause();
            this.openAudio.currentTime = 0;
            this.openAudio.volume = prevVol;
          }
        }).catch(() => {
          if (this.openAudio) this.openAudio.volume = prevVol;
        });
      }
    } catch {
      // Ignore unlock failures
    }
  }

  stopAll() {
    try {
      if (this.openAudio) {
        this.openAudio.pause();
        this.openAudio.currentTime = 0;
      }
      if (this.closeAudio) {
        this.closeAudio.pause();
        this.closeAudio.currentTime = 0;
      }
    } catch {
      // Ignore stop failures
    }
  }

  playOpen() {
    if (!this.enabled) return;
    this.init();
    if (!this.openAudio) return;
    try {
      if (this.closeAudio) {
        this.closeAudio.pause();
        this.closeAudio.currentTime = 0;
      }
      this.openAudio.currentTime = 0;
      const promise = this.openAudio.play();
      if (promise) promise.catch(() => {});
    } catch {
      // Suppress playback exceptions
    }
  }

  playClose() {
    if (!this.enabled) return;
    this.init();
    if (!this.closeAudio) return;
    try {
      if (this.openAudio) {
        this.openAudio.pause();
        this.openAudio.currentTime = 0;
      }
      this.closeAudio.currentTime = 0;
      const promise = this.closeAudio.play();
      if (promise) promise.catch(() => {});
    } catch {
      // Suppress playback exceptions
    }
  }
}

export const shishSound = new ShishSoundManager();
