import { Module } from "@nestjs/common";
import { Web_Scrapping } from "./web.controller";
import { Service } from "./web.service";
import { CacheModule } from "@nestjs/cache-manager";

@Module({
    imports: [
        CacheModule.register({
            ttl: 604800,
            max: 100,
        })
    ],
    controllers: [Web_Scrapping],
    providers: [Service],
})

export class WebModule {}