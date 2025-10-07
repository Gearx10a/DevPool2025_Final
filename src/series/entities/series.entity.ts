import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Series {
  @PrimaryGeneratedColumn()
  id_series: number;

  @Column()
  name: string;

  @Column()
  year: string;

  @Column()
  detail: string;

  @Column()
  score: number;

  @Column()
  rating: string;
}