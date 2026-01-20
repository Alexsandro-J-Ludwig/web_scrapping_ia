import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';
import { WebModule } from './scrapping/web.module';

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: async () => ({
        store: await redisStore({
          url: `redis://default:${process.env.REDIS_PASSWORD}@${process.env.REDIS_ENDPOINT}`,
          ttl: 604800000
        })
      })
    }),
    WebModule
  ],
})
export class AppModule {}
