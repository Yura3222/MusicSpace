import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { TrackModule } from "./track/track.module.js";
import { FileModule } from "./file/file.module.js";
import { ServeStaticModule } from "@nestjs/serve-static";
import * as path from 'path'
import { fileURLToPath } from "url";
import { AlbumModule } from "./album/album.module.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

@Module({
    imports: [
        ServeStaticModule.forRoot({
      rootPath: path.resolve(__dirname, '..', 'static'),
      serveRoot: '/',
    }),
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: ".env",
        }),

        MongooseModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const uri = configService.getOrThrow<string>("MONGO_URI");

                return {
                    uri,
                };
            },
        }),

        TrackModule,
        FileModule,
        AlbumModule
    ],
})
export class AppModule {}
