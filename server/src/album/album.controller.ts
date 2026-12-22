import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Query, UploadedFile, UploadedFiles, UseInterceptors } from "@nestjs/common";
import { ObjectId, Types } from "mongoose";
import { AlbumDTO } from "./dto/create-album.js";
import { AlbumService } from "./album.service.js";


@Controller('/album')
export class AlbumController {
    constructor(private AlbumService: AlbumService){
        
    }

@Post()
create(@Body() dto: AlbumDTO) {
    return this.AlbumService.create(dto)
}
    @Get()
    getAll() {
        return this.AlbumService.getAll()
    }
    @Get('/search')
    searchAlbum(@Query('query') query: string) {
        return this.AlbumService.searchAlbum(query)
    }
    @Get(':id')
    getOne(@Param('id') id: Types.ObjectId) {
      return this.AlbumService.getOne(id)
    }
    @Delete('/deleteTrack')
    deleteTrack(@Body() body: { trackId: string; albumId: string }) {
        return this.AlbumService.deleteTrack(body.trackId, body.albumId)
    }
     @Post('/increase')
    IncreaseCount(@Body() body: { albumId: string }) {
         return this.AlbumService.IncreaseCount(body.albumId)
    }
    @Post('/dicrease')
    DicreaseCount(@Body()body: { albumId: string }) {
         return this.AlbumService.DicreaseCount(body.albumId)
    }
    @Delete(':id')
    delete(@Param('id') id: Types.ObjectId) {
        return this.AlbumService.delete(id)
    }
    @Post('/add')
    addTrack(@Body() body: { trackId: Types.ObjectId; albumId: Types.ObjectId }) {
         return this.AlbumService.addTrack(body.trackId, body.albumId)
    }
    
    

}