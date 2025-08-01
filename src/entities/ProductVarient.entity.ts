import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./Product.entity";
import { ProductVariantOption } from "./ProductVariantOption.entity";

@Entity()
export class ProductVariant {
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    name:string

    @Column()
    price:number

    @ManyToOne(() => Product, (product) => product.variants)
    product:Product

    @OneToMany(() => ProductVariantOption, (option) => option.variant)
    options:ProductVariantOption[]
}

