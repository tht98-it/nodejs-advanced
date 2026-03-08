'use strict'

const { BadRequestError } = require('../core/error.response')
const { product, clothing, electronic, furniture } = require('../models/product.model')
const { findAllDraftsForShop, publishProductByShop, unPublishProductByShop, searchProductByUser, findProduct, findAllProducts } = require('../models/repositories/product.repo')


class ProductFactory {
    static productRegistry = {}

    static registerProductType(type, classRef) {
        ProductFactory.productRegistry[type] = classRef
    }

    static async createProduct(type, payload) {
        const productClass = ProductFactory.productRegistry[type]
        if (!productClass) throw new BadRequestError(`Invalid Product Type: ${type}`)

        return new productClass(payload).createProduct()
    }

    static async publishProductByShop({product_shop , product_id}) {
        return await publishProductByShop({product_shop , product_id})
    }

    static async unPublishProductByShop({product_shop , product_id}) {
        return await unPublishProductByShop({product_shop , product_id})
    }

    static async searchProducts({ keySearch }) {
        return await searchProductByUser({keySearch})
    }

    static async findAllProducts({
        limit = 50,
        sort = 'ctime',
        page = 1,
        filter = { isPublished: true }
    }) {
        return await findAllProducts({
            limit,
            sort,
            page,
            filter,
            select: ['product_name','product_price','product_thumb']
        })
    }

    static async findProduct({ product_id }) {
        return await findProduct({
            product_id,
            unSelect: ['__v']
        })
    }

    static async findAllDraftsForShop({ product_shop , limit = 50, skip = 0 }) {
        const query = { product_shop , isDraft : true}
        return await findAllDraftsForShop({query , limit , skip})
    }

    static async findAllPublishForShop({ product_shop , limit = 50, skip = 0 }) {
        const query = { product_shop , isPublished : true}
        return await findAllDraftsForShop({query , limit , skip})
    }
}

class Product {
    constructor({
        product_name, product_thumb, product_description, product_price,
        product_quantity, product_type, product_shop, product_attributes
    }) {
        this.product_name = product_name
        this.product_thumb = product_thumb
        this.product_description = product_description
        this.product_price = product_price
        this.product_quantity = product_quantity
        this.product_type = product_type
        this.product_shop = product_shop
        this.product_attributes = product_attributes
    }

    async createProductModel(product_id) {
        return await product.create({
            _id: product_id,
            product_name: this.product_name,
            product_thumb: this.product_thumb,
            product_description: this.product_description,
            product_price: this.product_price,
            product_quantity: this.product_quantity,
            product_type: this.product_type,
            product_shop: this.product_shop,
            product_attributes: this.product_attributes
        })
    }
}

const createProductBase = async (instance, modelCon) => {
    const newRecordCon = await modelCon.create({
        ...instance.product_attributes,
        product_shop: instance.product_shop
    })

    if (!newRecordCon) throw new BadRequestError(`Create new ${modelCon.modelName} error`)

    const newProduct = await instance.createProductModel(newRecordCon._id)
    
    if (!newProduct) throw new BadRequestError('Create new Product error')

    return newProduct
}

class Clothings extends Product {
    async createProduct() {
        return await createProductBase(this, clothing)
    }
}

class Electronics extends Product {
    async createProduct() {
        return await createProductBase(this, electronic)
    }
}

class Furnitures extends Product {
    async createProduct() {
        return await createProductBase(this, furniture)
    }
}

ProductFactory.registerProductType('Electronics', Electronics)
ProductFactory.registerProductType('Clothings', Clothings)
ProductFactory.registerProductType('Furnitures', Furnitures)

module.exports = ProductFactory