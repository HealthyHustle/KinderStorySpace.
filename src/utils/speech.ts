export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakStoryText(
  text: string,
  lang: 'id' | 'en',
  options?: { rate?: number; onEnd?: () => void; onError?: () => void }
): boolean {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'en' ? 'en-US' : 'id-ID';
  utterance.rate = options?.rate ?? 0.94;
  utterance.pitch = 1.06;

  const voices = window.speechSynthesis.getVoices();
  const targetPrefix = lang === 'en' ? 'en' : 'id';
  const matchedVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix) && v.name.toLowerCase().includes('google')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utterance);
  return true;
}
