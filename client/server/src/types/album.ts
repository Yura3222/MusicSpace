import { ITrack } from "./track.js"


export interface AlbumType {
    id: string,
    name: string, 
    trackCounts: number,
    description: string,
    tracks: ITrack[]
}