import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateNoteDto } from 'src/dto/create-note.dto';
import { Note } from 'src/entities/note.entity';
import { NoteGateway } from 'src/gateways/note.gateway';
import { Repository } from 'typeorm';

@Injectable()
export class NoteService {
  private readonly logger = new Logger(NoteService.name)

  constructor(
    @InjectRepository(Note)
    private noteRepository: Repository<Note>,

    private noteGateway: NoteGateway,
  ) { }

  async findAll(): Promise<Note[] | null> {
    return this.noteRepository.find()
  }

  async findById(id: number): Promise<Note | null> {
    return this.noteRepository.findOneBy({ id })
  }

  async createNewNote(createNoteDto: CreateNoteDto): Promise<Note> {
    const newNote = this.noteRepository.create(createNoteDto)
    const savedNote = await this.noteRepository.save(newNote)

    this.noteGateway.broadcastNotes(await this.findAll())

    return savedNote
  }
}

