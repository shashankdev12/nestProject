import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('subjects') // 👈 matches your MySQL table name

export class Subject {
@PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  logo: string; // ⚠️ 'class' is a reserved keyword in JS; see note below

  @Column()
  status: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  modified?: string;

}
