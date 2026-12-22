import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { FileService } from "../file/file.service.js";
import { Album, AlbumSchema } from "./schemas/album.schema.js";
import { AlbumController } from "./album.controller.js";
import { AlbumService } from "./album.service.js";


@Module({
    imports: [
        MongooseModule.forFeature([{name: Album.name, schema: AlbumSchema}]),
    ],
  controllers: [AlbumController],
  providers: [AlbumService]
})

export class AlbumModule{

}