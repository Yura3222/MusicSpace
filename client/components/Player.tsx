"use client";

import { Pause, PlayArrow, VolumeUp } from "@mui/icons-material";
import { Grid, IconButton } from "@mui/material";
import { FC, useEffect } from "react";
import TrackProgress from "./TrackProgress";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import { useActions } from "@/hooks/useActions";
import { audio, playAudio } from "@/app/utils/audio";
import '../app/styles/player.css'

const Player: FC = () => {
  const { pause, volume, active, duration, currentTime } = useTypedSelector(
    (state) => state.player,
  );

  const { pauseTrack, playTrack, setVolume, setCurrentTime, setDuration } =
    useActions();
  useEffect(() => {
    const onTime = () => {
      setCurrentTime(audio.currentTime);
    };
    const onPlay = () => playTrack();
    const onPause = () => pauseTrack();

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    audio.volume = volume / 100;

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);
  useEffect(() => {
    const onLoaded = () => {
      setDuration(Math.ceil(audio.duration || 0));
    };

    audio.addEventListener("loadedmetadata", onLoaded);

    if (audio.readyState >= 1) {
      onLoaded();
    }

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
    };
  }, [active]);

  const togglePlay = async () => {
    if (!active) return;

    if (audio.paused) {
      try {
        await playAudio(active.audio);
      } catch (e) {
        console.error("Audio playback error:", e);
      }
    } else {
      audio.pause();
    }
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);

    audio.volume = value / 100;
    setVolume(value);
  };

  const changeCurrentTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    audio.currentTime = Number(e.target.value);
    setCurrentTime(audio.currentTime);
  };

  return (
    <Grid className="player">
      <IconButton
        className="player-button"
        onClick={togglePlay}
        disabled={!active}
      >
        {!pause ? <Pause /> : <PlayArrow />}
      </IconButton>
      {active?.picture &&  
      <img
        className="track-picture1"
        width={70}
        height={70}
        src={`${process.env.NEXT_PUBLIC_API_URL}/${active?.picture}`}
        alt={active?.name}
      />
      }
      
      <Grid className="player-track-info">
         
        <div className="player-track-name">
          {active?.name || "Трек не вибрано"}
        </div>

        <div className="player-track-artist">{active?.artist || " "}</div>
      </Grid>

      <div className="player-progress">
        <TrackProgress
          left={currentTime}
          right={duration}
          onChange={changeCurrentTime}
        />
      </div>

      <div className="player-volume">
        <VolumeUp className="player-volume-icon" />

        <TrackProgress left={volume} right={100} onChange={changeVolume} />
      </div>
    </Grid>
  );
};

export default Player;
