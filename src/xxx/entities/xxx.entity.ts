import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Xxx {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

}