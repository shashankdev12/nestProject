import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('classes') // 👈 matches your MySQL table name
export class SchoolClass {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  school_id: string;

  @Column()
  class: string; // ⚠️ 'class' is a reserved keyword in JS; see note below

  @Column()
  status: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  modified?: string;
}
