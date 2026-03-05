'use strict'

const { product, electronic, furniture, clothing } = require("../../models/product.model")
const { Types } = require('mongoose')

const findAllDraftsForShop = async ({ query, limit, skip }) => {
    return await queryProduct({query , limit , skip})
}

const findAllPublishForShop = async ({ query, limit, skip }) => {
    return await queryProduct({query , limit , skip})
}

const searchProductByUser = async ({ keySearch }) => {
    const result = await product
        .find(
            { $text: { $search: keySearch } },
            { score: { $meta: "textScore" } }
        )
        .sort({ score: { $meta: "textScore" } })
        .lean()

    return result
}

const publishProductByShop = async ({ product_shop, product_id }) => {
    const { modifiedCount } = await product.updateOne(
        {
            product_shop: new Types.ObjectId(product_shop),
            _id: new Types.ObjectId(product_id)
        },
        {
            $set: {
                isDraft: false,
                isPublished: true
            }
        }
    )

    return modifiedCount
}

const unPublishProductByShop = async ({ product_shop, product_id }) => {
    const { modifiedCount } = await product.updateOne(
        {
            product_shop: new Types.ObjectId(product_shop),
            _id: new Types.ObjectId(product_id)
        },
        {
            $set: {
                isDraft: true,
                isPublished: false
            }
        }
    )

    return modifiedCount
}


const queryProduct = async ({ query, limit, skip }) => {
    return await product.find(query)
    .populate('product_shop', 'name email -_id')
    .sort({ updateAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean()
    .exec()
}

module.exports = {
    findAllDraftsForShop,
    publishProductByShop,
    findAllPublishForShop,
    unPublishProductByShop,
    searchProductByUser
}