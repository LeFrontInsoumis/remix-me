import { useCallback, useEffect, useRef, useState } from 'react';

export type RecorderStatus =
  | 'idle'
  | 'requesting'
  | 'recording'
  | 'stopped'
  | 'denied'
  | 'unsupported'
  | 'error';

export const BAR_COUNT = 14;
const IDLE_LEVEL = 0.15;
// Avec fftSize = 256, chaque bin fait sampleRate / 256 Hz (≈ 187 Hz à 48 kHz).
// Les 40 premiers bins couvrent la voix humaine (jusqu'à ~7,5 kHz).
const SPEECH_BINS = 40;

const idleLevels = (): number[] => Array<number>(BAR_COUNT).fill(IDLE_LEVEL);

function pickMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t)) ?? '';
}

/**
 * Enregistrement audio local : micro (getUserMedia), enregistrement (MediaRecorder),
 * niveaux réels (Web Audio API). Aucun envoi réseau.
 */
export function useAudioRecorder() {
  const [status, setStatus] = useState<RecorderStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [levels, setLevels] = useState<number[]>(idleLevels);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const mountedRef = useRef(false);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const urlRef = useRef<string | null>(null);

  // Libère le micro, le contexte audio et la boucle d'animation
  const releaseAudio = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    void audioCtxRef.current?.close();
    audioCtxRef.current = null;
  }, []);

  const revokeUrl = useCallback(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') rec.stop(); // déclenche onstop
  }, []);

  const start = useCallback(async () => {
    if (recorderRef.current?.state === 'recording') return;

    const hasApi =
      !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
    if (!hasApi) {
      setStatus('unsupported');
      setError(
        "Ton navigateur ne permet pas l'enregistrement audio. Vérifie que la page est ouverte en HTTPS ou sur localhost."
      );
      return;
    }

    revokeUrl();
    setAudioUrl(null);
    setAudioBlob(null);
    setError(null);
    setStatus('requesting');

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        setStatus('denied');
        setError(
          "L'accès au micro a été refusé. Autorise le micro dans les réglages de ton navigateur (cadenas dans la barre d'adresse), puis réessaie."
        );
      } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
        setStatus('error');
        setError("Aucun micro n'a été détecté sur cet appareil.");
      } else {
        setStatus('error');
        setError("Impossible d'accéder au micro. Réessaie.");
      }
      return;
    }

    // Le composant a pu être démonté pendant la demande d'autorisation
    if (!mountedRef.current) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    streamRef.current = stream;

    const mimeType = pickMimeType();
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onerror = () => {
      setStatus('error');
      setError("L'enregistrement a été interrompu.");
      releaseAudio();
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, {
        type: recorder.mimeType || mimeType || 'audio/webm',
      });
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setAudioBlob(blob);
      setAudioUrl(url);
      setStatus('stopped');
      setLevels(idleLevels());
      releaseAudio();
    };

    // Analyse du volume en temps réel
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioCtx = new AudioCtx();
    audioCtxRef.current = audioCtx;
    void audioCtx.resume();

    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.6;
    audioCtx.createMediaStreamSource(stream).connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    const groupSize = SPEECH_BINS / BAR_COUNT;

    const tick = () => {
      analyser.getByteFrequencyData(data);
      const next = Array.from({ length: BAR_COUNT }, (_, i) => {
        const from = Math.floor(i * groupSize);
        const to = Math.max(from + 1, Math.floor((i + 1) * groupSize));
        let sum = 0;
        for (let b = from; b < to; b++) sum += data[b];
        const avg = sum / (to - from) / 255;
        return Math.min(1, Math.max(IDLE_LEVEL, avg * 1.8));
      });
      setLevels(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    recorder.start(250); // un chunk toutes les 250 ms
    setStatus('recording');
    tick();
  }, [releaseAudio, revokeUrl]);

  // Remet à zéro l'enregistrement précédent (impossible pendant un enregistrement)
  const reset = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') return;
    revokeUrl();
    setAudioUrl(null);
    setAudioBlob(null);
    setError(null);
    setStatus('idle');
    setLevels(idleLevels());
  }, [revokeUrl]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const rec = recorderRef.current;
      if (rec) {
        rec.onstop = null; // évite de créer une URL après le démontage
        if (rec.state !== 'inactive') rec.stop();
      }
      releaseAudio();
      revokeUrl();
    };
  }, [releaseAudio, revokeUrl]);

  return {
    status,
    error,
    levels,
    audioBlob,
    audioUrl,
    isRecording: status === 'recording',
    start,
    stop,
    reset,
  };
}
