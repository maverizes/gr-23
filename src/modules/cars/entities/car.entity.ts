import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('cars')
export class Car {
    @PrimaryGeneratedColumn() id: number;
    @Column() brand: string;
    @Column() model: string;
    @Column() price: number;
    @Column({ default: true }) is_available: boolean;
}
