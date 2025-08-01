import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "./Category.entity";
import { Brand } from "./Brand.entity";
import { Review } from "./Review.entity";
import { ProductVariant } from "./ProductVarient.entity";

@Entity()
export class Product {

    @PrimaryGeneratedColumn()
    id:number

    @Column()
    name:string

    @Column()
    handle:string

    @ManyToOne(() => Category,(cat) => cat.id)
    category:number


    @ManyToOne(() => Brand,(brand) => brand.id)
    brand:number

    @OneToOne(() => Review,{nullable:true,cascade:true})
    @JoinColumn()
    review:number

    @OneToMany(()=> ProductVariant,(variant)=> variant.product)
    variants:ProductVariant[]
}