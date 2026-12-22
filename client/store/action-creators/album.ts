import { AlbumAction, AlbumActionsType } from "@/types/album";
import { Dispatch } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAlbums = () => {
  return async (dispatch: Dispatch<AlbumAction>) => {
    try {
      const response = await axios.get("http://localhost:5000/album");
      console.log(response.data);
      console.log(Array.isArray(response.data));
      dispatch({ type: AlbumActionsType.FETCH_ALBUMS, payload: response.data });
    } catch (e) {
      dispatch({
        type: AlbumActionsType.FETCH_ALBUMS_ERROR,
        payload: "Виникла помилка при завантаженні альбомів!",
      });
    }
  };
};
export const searchAlbums = (query: string) => {
  return async (dispatch: Dispatch<AlbumAction>) => {
    try {
      const response = await axios.get(
        "http://localhost:5000/album/search?query=" + query,
      );
      console.log(response.data);
      console.log(Array.isArray(response.data));
      dispatch({ type: AlbumActionsType.FETCH_ALBUMS, payload: response.data });
    } catch (e) {
      dispatch({
        type: AlbumActionsType.FETCH_ALBUMS_ERROR,
        payload: "Виникла помилка при завантаженні альбомів!",
      });
    }
  };
};
