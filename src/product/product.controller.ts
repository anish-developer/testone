import { Body, Controller, Post } from "@nestjs/common";
import { ProductService } from "./product.service";
import { stat } from "fs";
import { SearchProductDto } from "./dto/searchProduct.dto";

@Controller('product')
export class ProductController {
    constructor(private productService: ProductService){}


    @Post('search')
    async searchProducts(@Body() dto: SearchProductDto) {
        try {
            const productSearch = await this.productService.searchProducts(dto)
if(!productSearch){
    return {
        statusCode: 404,
        message: 'No products found',
        error: 'Not Found',
        data: null
    }
}            

return {
     statusCode: 200,
        message: 'products found',
        error: '',
        data: productSearch

}
        } catch (error) {
            return {
                statusCode: 500,
                message: 'Internal Server Error',
                error: error.message,
                data:null
            }
        }
    }
}