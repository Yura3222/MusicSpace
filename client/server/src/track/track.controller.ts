import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Query, UploadedFile, UploadedFiles, UseInterceptors } from "@nestjs/common";
import { TrackService } from "./track.service.js";
import { CreateTrackDto } from "./dto/create-task.dto.js";
import { ObjectId, Types } from "mongoose";
import { Express } from 'express';
import { Multer } from 'multer';
import { CreateCommentDto } from "./dto/create-comment.dto.js";
import { FileFieldsInterceptor } from "@nestjs/platform-express";


@Controller('/tracks')
export class TrackController {
    constructor(private trackService: TrackService){

    }

@Post()
@UseInterceptors(FileFieldsInterceptor([
    { name: 'picture', maxCount: 1 },
    { name: 'audio', maxCount: 1 }
]))
create(
    @UploadedFiles() files: {
        'picture'?: Express.Multer.File[];
        audio?: Express.Multer.File[];
    },
    @Body() dto: CreateTrackDto
) {
    console.log(files);
    const {picture, audio} = files
    if (!picture || !audio) {
    throw new BadRequestException('Picture and audio are required');
}
    return this.trackService.create(dto, picture[0], audio[0]);
}
    @Get()
    getAll(@Query('count') count: number,
           @Query('offset') offset: number
) {
        return this.trackService.getAll(count, offset)
    }

    @Get('/search')
    search(@Query('query') query: string) {
        return this.trackService.search(query)
    }

    @Get(':id')
    getOne(@Param('id') id: Types.ObjectId) {
      return this.trackService.getOne(id)
    }
    @Delete(':id')
    delete(@Param('id') id: Types.ObjectId) {
        return this.trackService.delete(id)
    }
    @Post('/comment')
    addComment(@Body() dto: CreateCommentDto) {
         return this.trackService.addComment(dto)
    }

    @Post('/listen/:id')
    listen(@Param('id') id: Types.ObjectId) {
       return this.trackService.listen(id)
    }
}