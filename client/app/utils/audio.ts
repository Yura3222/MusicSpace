export const audio =
  typeof window !== "undefined"
    ? new Audio()
    : (null as unknown as HTMLAudioElement);

export const getAudioUrl = (path: string) => {
  if (path.startsWith("http")) return path;
  return `http://localhost:5000/${path}`;
};

export const playAudio = async (path: string) => {
  if (!audio) return;

  if (audio.src !== getAudioUrl(path)) {
    audio.src = getAudioUrl(path);
  }

  await audio.play();
};

export const pauseAudio = () => {
  audio?.pause();
};