import { Injectable, NotFoundException, Type } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Types } from 'mongoose';
import { FileService, FileType } from '../file/file.service.js';
import { Album, AlbumDocument } from './schemas/album.schema.js';
import { AlbumDTO } from './dto/create-album.js';
import { Track } from '../track/schemas/track.schemas.js';

@Injectable()
export class AlbumService {
  constructor(
    @InjectModel(Album.name) private AlbumModel: Model<AlbumDocument>,
  ) {}

  async create(dto: AlbumDTO): Promise<Album> {
    const album = await this.AlbumModel.create(dto);
    return album;
  }
  async getAll(): Promise<Album[]> {
    const albums = await this.AlbumModel.find().populate('tracks');
    return albums;
  }
  async getOne(id: Types.ObjectId): Promise<Album> {
    const album = await this.AlbumModel.findById(id).populate('tracks');

    if (!album) {
      throw new NotFoundException('Track not found');
    }

    return album;
  }

async deleteTrack(trackId: string, albumId: string) {

  const trackObjectId = new Types.ObjectId(trackId);
  const albumObjectId = new Types.ObjectId(albumId);

  const album = await this.AlbumModel.findById(albumObjectId);

  if (!album) {
    throw new NotFoundException('Album not found');
  }

  const exists = album.tracks.some(
    t => t.equals(trackObjectId),
  );

  if (!exists) {
    throw new NotFoundException('Track not found in album');
  }

  album.tracks = album.tracks.filter(
    t => !t.equals(trackObjectId),
  );

  await album.save();

  return album;
}


  async delete(id: Types.ObjectId): Promise<Types.ObjectId> {
    const album = await this.AlbumModel.findByIdAndDelete(id);

    if (!album) {
      throw new NotFoundException('Track not found');
    }

    return album._id;
  }


  async addTrack(
    trackId: Types.ObjectId,
    albumId: Types.ObjectId,
  ): Promise<Types.ObjectId> {
    const album = await this.AlbumModel.findById(albumId);
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    album.tracks.push(trackId);
    album.save()
    return trackId;
  }

  async IncreaseCount(
    albumId: string,
  ): Promise<Types.ObjectId> {
    const album = await this.AlbumModel.findById(albumId)
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    album.trackCounts += 1
    album.save()
    return album._id
  }
  async DicreaseCount(
    albumId: string,
  ): Promise<Types.ObjectId> {
    const album = await this.AlbumModel.findById(albumId)
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    if(album.trackCounts == 0) {
      return album._id
    }
    album.trackCounts -= 1
    album.save()
    return album._id
  }
  async searchAlbum(
    query: string,
  ): Promise<Album[]> {
     const albums = await this.AlbumModel.find({
            name: {$regex: new RegExp(query, 'i')}
         })
         return albums
  }
}

