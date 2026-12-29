import { Injectable, NotFoundException, Type } from '@nestjs/common';
import { Types } from 'mongoose';
import { AlbumDTO } from './dto/create-album.js';
import db from '../db.js'
import { AlbumType } from '../types/album.js';

@Injectable()
export class AlbumService {
  constructor() {}


  async create(dto: AlbumDTO): Promise<AlbumType> {
    const album = await db.query('INSERT INTO albums (name, description) VALUES ($1, $2) RETURNING *', [dto.name, dto.description])
    return album.rows[0];
  }
  async getAll(): Promise<AlbumType[]> {
    const albums = await db.query("SELECT albums.id, albums.name, albums.trackscounts, albums.description, COALESCE(JSON_AGG(JSON_BUILD_OBJECT('id', tracks.id, 'name', tracks.name, 'artist', tracks.artist, 'text', tracks.text, 'picture', tracks.picture, 'audio', tracks.audio, 'listens', tracks.listens)) FILTER (WHERE tracks.id IS NOT NULL), '[]') AS tracks FROM albums LEFT JOIN tracks ON albums.id = tracks.album_id GROUP BY albums.id;")
    return albums.rows;
  }
  async getOne(id: Types.ObjectId): Promise<AlbumType> {
    const album = await db.query("SELECT albums.id, albums.name AS album_name, albums.trackscounts, albums.description, COALESCE(JSON_AGG(JSON_BUILD_OBJECT('id', tracks.id, 'name', tracks.name, 'artist', tracks.artist, 'text', tracks.text, 'picture', tracks.picture, 'audio', tracks.audio, 'listens', tracks.listens)) FILTER (WHERE tracks.id IS NOT NULL), '[]') AS tracks FROM albums LEFT JOIN tracks ON albums.id = tracks.album_id WHERE albums.id = $1 GROUP BY albums.id;", [id])

    if (album.rows.length === 0) {
      throw new NotFoundException('Track not found');
    }

    return album.rows[0];
  }

async deleteTrack(trackId: string) {
  const album = await db.query('update tracks set album_id = null where tracks.id = $1 RETURNING *', [trackId]);

  if (album.rows.length === 0) {
      throw new NotFoundException('Track not found');
    }
    
  return album.rows[0];
}


  async delete(id: Types.ObjectId): Promise<Types.ObjectId> {
     await db.query(
        'UPDATE tracks SET album_id = NULL WHERE album_id = $1',
        [id]
    );

    const album = await db.query(
        'DELETE FROM albums WHERE id = $1 RETURNING *',
        [id]
    );

    if (album.rows.length === 0) {
      throw new NotFoundException('Track not found');
    }

    return album.rows[0];
  }


  async addTrack(
    trackId: Types.ObjectId,
    albumId: Types.ObjectId,
  ): Promise<Types.ObjectId> {
    const track = await db.query('update tracks set album_id = $1 where id = $2 RETURNING *', [albumId, trackId])

    if (track.rows.length === 0) {
      throw new NotFoundException('Track not found');
    }

    return track.rows[0]
  }

  async IncreaseCount(
    albumId: string,
  ): Promise<AlbumType> {
    const album = await db.query('update albums set trackscounts = trackscounts + 1 where id = $1 RETURNING *', [albumId])
 if (album.rows.length === 0) {
        throw new NotFoundException('Album not found');
    }

    return album.rows[0]
  }
  async DicreaseCount(albumId: string): Promise<AlbumType> {
    const album = await db.query(
        `UPDATE albums
         SET trackscounts = trackscounts - 1
         WHERE id = $1 AND trackscounts > 0
         RETURNING *`,
        [albumId]
    );

    if (album.rows.length === 0) {
        throw new NotFoundException('Album not found or trackCount is minimum');
    }

    return album.rows[0];
}
  async searchAlbum(
    query: string,
  ): Promise<AlbumType[]> {
     const albums = await db.query('select * from albums where name ILIKE $1', [`%${query}%`])
         return albums.rows
  }
}

