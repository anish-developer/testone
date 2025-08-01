import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductVariant } from "./ProductVarient.entity";

@Entity()
export class ProductVariantOption {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    value: string;

    @ManyToOne(() => ProductVariant, (variant) => variant.options)
    variant: ProductVariant;
}