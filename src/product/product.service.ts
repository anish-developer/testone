import {  Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "src/entities/Product.entity";
import { Repository } from "typeorm";
import { SearchProductDto } from "./dto/searchProduct.dto";
@Injectable()
export class ProductService {
    constructor(@InjectRepository(Product) private productRepository: Repository<Product>) {}


    async searchProducts(dto:SearchProductDto){
        let {brand,category,handle,limit =1,name,optionType,page =1,priceMax,priceMin,ratingMax,ratingMin,variantOptions= []} = dto;

        const query = this.productRepository.createQueryBuilder('product').leftJoin('product.category','category').leftJoin('product.brand','brand').leftJoin('product.review','review').leftJoin('product.variants','variants').leftJoin('variants.options','options')

        if(handle){
            query.andWhere('product.handle Like :handle',{handle: `%${handle}`})
        }
        if(category){
            query.andWhere('category.name like :category',{category: `%${category}`})
        }
        if(brand){
             query.andWhere('brand.name like :brand',{brand: `%${brand}`})
        }

        if(ratingMin){
            query.andWhere('review.rating >= :ratingMin',{ratingMin:ratingMin})
        }
        if(ratingMax){
            query.andWhere('review.rating <= :ratingMax',{ratingMax:ratingMax})
        }

        if(priceMin){
            query.andWhere('variants.price >= :priceMin',{priceMin:priceMin})
        }
        if(priceMax){
            query.andWhere('variants.price  <= :priceMin',{priceMax:priceMax})
        }


        if(variantOptions?.length >0){
            const optionConditions = variantOptions.map((option,i) =>{
                const [name,value] = option.split(':')
                return `(option.name = :name${i}) AND option.value = :value${i}`
            })
            const conditionString = optionConditions.join(optionType === "AND" ?"AND" : 'OR')

            const params:any = variantOptions.reduce((acc,opt:any,i) => {
                const [name,value] = opt.slice(':')
                acc[`name${i}`]= name
                acc[`value${i}`]= value
                return acc
            })

            query.andWhere(conditionString,params)
        }

        const [products,total]= await query.take(limit).skip((page-1)* limit).getManyAndCount()

        return {data:products,page,limit,total}
    }
}