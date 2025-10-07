import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id_trans: number;

  @Column()
  id_series: number;

  @Column()
  id_user: number;

  @Column()
  score: number;
}