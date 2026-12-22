import { TrackAction, TrackActionTypes } from "@/types/track";
import { Dispatch } from "@reduxjs/toolkit";
import axios from "axios";
import $host from "@/app/api/axios";

export const fetchTracks = () => {
  return async (dispatch: Dispatch<TrackAction>) => {
    try {
      const response = await $host.get("/tracks");

      console.log(response.data);
      console.log(Array.isArray(response.data));

      dispatch({
        type: TrackActionTypes.FETCH_TRACK,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: TrackActionTypes.FETCH_TRACKS_ERROR,
        payload: "Виникла помилка при завантаженні треків!",
      });
    }
  };
};

export const searchTracks = (query: string) => {
  return async (dispatch: Dispatch<TrackAction>) => {
    try {
      const response = await $host.get("/tracks/search", {
        params: { query },
      });

      console.log(response.data);
      console.log(Array.isArray(response.data));

      dispatch({
        type: TrackActionTypes.FETCH_TRACK,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: TrackActionTypes.FETCH_TRACKS_ERROR,
        payload: "Виникла помилка при завантаженні треків!",
      });
    }
  };
};
