import { Column } from "typeorm";

export class Product {
    @Column() title: string;
    @Column() price: number;
    @Column() quantity: number;
}
