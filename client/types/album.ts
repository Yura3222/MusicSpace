import { ITrack } from "./track"


export interface AlbumType {
    _id: string,
    name: string, 
    trackCounts: number,
    description: string,
    tracks: ITrack[]
}

export interface AlbumState {
    albums: AlbumType[],
    error: string
}

export enum AlbumActionsType {
     FETCH_ALBUMS = "ALBUM_ALBUMS",
 FETCH_ALBUMS_ERROR = "FETCH_ALBUMS_ERROR",
}

interface FetchAlbumsAction {
  type: AlbumActionsType.FETCH_ALBUMS,
  payload: AlbumType[]
}
interface FetchAlbumsErrorAction {
  type: AlbumActionsType.FETCH_ALBUMS_ERROR,
  payload: string
}

export type AlbumAction = FetchAlbumsAction | FetchAlbumsErrorAction