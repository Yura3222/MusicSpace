import { configureStore, combineReducers, AnyAction, ThunkDispatch } from "@reduxjs/toolkit";
import { playerReducer } from "./reducers/playerReducer";
import { trackReducer } from "./reducers/trackReducer";
import { albumReducer } from "./reducers/albumsReducer";

const rootReducer = combineReducers({
  player: playerReducer,
  track: trackReducer,
  album: albumReducer
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;