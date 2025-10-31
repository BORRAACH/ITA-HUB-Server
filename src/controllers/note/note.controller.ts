import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateNoteDto } from 'src/dto/create-note.dto';
import { Note } from 'src/entities/note.entity';
import { NoteService } from 'src/services/note/note.service';

@Controller('note')
export class NoteController {
  constructor(private readonly noteService: NoteService) { }

  @Get('find-all-notes')
  findAll(): Promise<Note[] | null> {
    return this.noteService.findAll()
  }

  @Post()
  createNewNote(@Body() createNoteDto: CreateNoteDto): Promise<Note> {
    return this.noteService.createNewNote(createNoteDto)
  }

}
