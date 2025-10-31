import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteController } from 'src/controllers/note/note.controller';
import { Note } from 'src/entities/note.entity';
import { NoteGateway } from 'src/gateways/note.gateway';
import { NoteService } from 'src/services/note/note.service';

@Module({
  imports: [TypeOrmModule.forFeature([Note])],
  controllers: [NoteController],
  providers: [NoteService, NoteGateway]
})
export class NoteModule { }
