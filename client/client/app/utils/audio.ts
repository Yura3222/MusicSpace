export const audio =
  typeof window !== "undefined"
    ? new Audio()
    : (null as unknown as HTMLAudioElement);

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getAudioUrl = (path: string) => {
  if (path.startsWith("http")) return path;

  return `${API_URL}/${path.replace(/^\/+/, "")}`;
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