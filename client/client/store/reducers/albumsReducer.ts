import { AlbumAction, AlbumActionsType, AlbumState } from "@/types/album";

const initialState: AlbumState = {
  albums: [],
  error: "",
};

export const albumReducer = (
  state = initialState,
  action: AlbumAction,
): AlbumState => {
  switch (action.type) {
        case AlbumActionsType.FETCH_ALBUMS_ERROR:
            return {...state, error: action.payload}
        case AlbumActionsType.FETCH_ALBUMS:
            return {error: "", albums: action.payload}
        default: 
          return state
     }
   
};
