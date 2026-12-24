import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AlbumsModule } from './albums/albums.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CollectionsModule } from './collections/collections.module.js';

@Module({
  imports: [AlbumsModule, AuthModule, UsersModule, CollectionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
