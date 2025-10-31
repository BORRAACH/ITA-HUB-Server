import { Column, Entity, PrimaryGeneratedColumn, Table } from "typeorm";

@Entity('note')
export class Note {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  math: string;

  @Column()
  physic: string;

  @Column()
  chemstry: string;

  @Column()
  portuguese: string;

  @Column()
  english: string;
}
