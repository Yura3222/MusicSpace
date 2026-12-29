import { Module } from "@nestjs/common";
import { AlbumController } from "./album.controller.js";
import { AlbumService } from "./album.service.js";


@Module({
  controllers: [AlbumController],
  providers: [AlbumService]
})

export class AlbumModule{

}