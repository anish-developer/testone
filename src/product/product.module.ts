import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/entities/Product.entity';
import { Category } from 'src/entities/Category.entity';
import { Brand } from 'src/entities/Brand.entity';
import { ProductVariant } from 'src/entities/ProductVarient.entity';
import { ProductVariantOption } from 'src/entities/ProductVariantOption.entity';
import { Review } from 'src/entities/Review.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
        Product,
        Category,
        Brand,
        ProductVariant,
        ProductVariantOption,
        Review
    ])
  ],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
