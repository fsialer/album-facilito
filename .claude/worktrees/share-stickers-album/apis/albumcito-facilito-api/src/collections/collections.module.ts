import { Module } from '@nestjs/common';
import { CollectionsController } from './collections.controller.js';
import { CollectionsService } from './collections.service.js';
import { AlbumsModule } from '../albums/albums.module.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [AlbumsModule, UsersModule],
  controllers: [CollectionsController],
  providers: [CollectionsService],
})
export class CollectionsModule {}
