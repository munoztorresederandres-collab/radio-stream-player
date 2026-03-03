import { useState, useEffect, useRef, useCallback } from 'react';

interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
}

export function useAudio(streamUrl?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [state, setState] = useState<AudioState>({
    isPlaying: false,
    isLoading: false,
    error: null,
    volume: 1,
  });

  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.loop = true;
      audio.crossOrigin = "anonymous";
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    const handlePlaying = () =>
      setState(s => ({ ...s, isPlaying: true, isLoading: false, error: null }));

    const handlePause = () =>
      setState(s => ({ ...s, isPlaying: false }));

    const handleError = () =>
      setState(s => ({
        ...s,
        isPlaying: false,
        isLoading: false,
        error: 'Failed to load stream'
      }));

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && audio.paused) {
        audio.play().catch(() => {});
      }
    });

    return () => {
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current && streamUrl) {
      if (audioRef.current.src !== streamUrl) {
        audioRef.current.src = streamUrl;
      }
    }
  }, [streamUrl]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !streamUrl) return;

    try {
      setState(s => ({ ...s, error: null }));

      if (audio.paused) {
        setState(s => ({ ...s, isLoading: true }));
        await audio.play();
      } else {
        audio.pause();
      }

    } catch {
      setState(s => ({
        ...s,
        isPlaying: false,
        isLoading: false,
        error: 'Playback blocked'
      }));
    }
  }, [streamUrl]);

  const setVolume = useCallback((value: number) => {
    if (audioRef.current) {
      const v = Math.max(0, Math.min(1, value));
      audioRef.current.volume = v;
      setState(s => ({ ...s, volume: v }));
    }
  }, []);

  return {
    ...state,
    togglePlay,
    setVolume,
  };
}
