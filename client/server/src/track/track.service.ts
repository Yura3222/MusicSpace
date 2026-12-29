import { Injectable, NotFoundException } from "@nestjs/common";
import { Types } from "mongoose";
import { CreateTrackDto } from "./dto/create-task.dto.js";
import { CreateCommentDto } from "./dto/create-comment.dto.js";
import { FileService, FileType } from "../file/file.service.js";
import db from '../db.js';
import { ITrack } from "../types/track.js";
 


@Injectable()
export class TrackService{
    constructor(private fileService: FileService) {

    }
     
    async create(dto: CreateTrackDto, picture: Express.Multer.File, audio: Express.Multer.File): Promise<ITrack> {
        const {name, artist, text} = dto
        const audioPath = this.fileService.createFile(FileType.AUDIO, audio)
        const picturePath = this.fileService.createFile(FileType.IMAGE, picture)
        const track = await db.query('INSERT INTO tracks (name, artist, text, picture, audio) VALUES ($1, $2, $3, $4, $5) RETURNING *', [name, artist, text, picturePath, audioPath])
        return track.rows[0]

    }
async getAll(): Promise<ITrack[]> {
    const tracks = await db.query("SELECT tracks.*, COALESCE(JSON_AGG(JSON_BUILD_OBJECT('id', comments.id, 'text', comments.text, 'username', comments.username)) FILTER (WHERE comments.id IS NOT NULL), '[]') AS comments FROM tracks LEFT JOIN comments ON tracks.id = comments.track_id GROUP BY tracks.id");
    return tracks.rows;
}
    async getOne(id: Types.ObjectId): Promise<ITrack> {
    const track = await db.query("SELECT tracks.*, COALESCE(JSON_AGG(JSON_BUILD_OBJECT('id', comments.id, 'text', comments.text, 'username', comments.username)) FILTER (WHERE comments.id IS NOT NULL), '[]') AS comments FROM tracks LEFT JOIN comments ON tracks.id = comments.track_id WHERE tracks.id = $1 GROUP BY tracks.id;", [id])

    if (track.rows.length === 0) {
    throw new NotFoundException("Track not found");
}

    return track.rows[0];
}
    async delete(id: Types.ObjectId): Promise<Types.ObjectId> {
    await db.query('update comments set track_id = null where track_id = $1', [id])

    const track = await db.query('delete from tracks where id = $1 RETURNING *', [id])

    if (track.rows.length === 0) {
    throw new NotFoundException("Track not found");
}
    return track.rows[0];
}

    async addComment(dto: CreateCommentDto): Promise<Comment> {
        const comment = await db.query('INSERT INTO comments (username, text, track_id) VALUES($1, $2, $3) RETURNING *', [dto.username, dto.text, dto.trackId]);
    return comment.rows[0];
    
}

    async listen(id: Types.ObjectId) {
        const track = await db.query('UPDATE tracks SET listens = listens + 1 WHERE id = $1 RETURNING *',
    [id])
    }
    
    async search(query: string): Promise<ITrack[]> {
    const tracks = await db.query(
        'SELECT * FROM tracks WHERE name ILIKE $1 ',
        [`%${query}%`]
    );

    return tracks.rows;
}
}