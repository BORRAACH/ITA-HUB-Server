import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

Entity('user')
export class User {

  @PrimaryGeneratedColumn()
  private id: number;

  @Column()
  private name: string;

  @Column()
  private surname: string;

  @Column()
  private email: string;

  @Column()
  private password: string;

}
