'use strict'

const { asyncHandler } = require("../auth/checkAuth")
const ProductServiceV2 = require("../services/product.service.xxx")
const { SuccessResponse } = require("../core/success.response")

class ProductController {

    createProduct = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Create product success!',
            metadata: await ProductServiceV2.createProduct(
                req.body.product_type,
                {
                    ...req.body,
                    product_shop: req.user.userId
                }
            )
        }).send(res)
    })

    publishProductByShop = async (req, res, next) => {
        new SuccessResponse({
            message: 'Publish Product success!',
            metadata: await ProductServiceV2.publishProductByShop(
                {
                    product_id: req.params.id,
                    product_shop : req.user.userId
                }
            )
        }).send(res)
    }

    unPublishProductByShop = async (req, res, next) => {
        new SuccessResponse({
            message: 'Unpublish Product success!',
            metadata: await ProductServiceV2.unPublishProductByShop(
                {
                    product_id: req.params.id,
                    product_shop : req.user.userId
                }
            )
        }).send(res)
    }

    // QUERY 
    /**
     * @desc Get All Drafts for Shop
     * @param { Number} limit
     * @param { Number} skip
     * @return { JSON }
     */
    getAllDraftsForShop = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Get all drafts success!',
            metadata: await ProductServiceV2.findAllDraftsForShop({
                product_shop: req.user.userId
            })
        }).send(res)
    })

    getAllPublishForShop = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Get all publish success!',
            metadata: await ProductServiceV2.findAllPublishForShop({
                product_shop: req.user.userId
            })
        }).send(res)
    })

    getListSearchProduct = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Get list getAllPublishForShop success!',
            metadata: await ProductServiceV2.searchProducts(req.params)
        }).send(res)
    })

    findAllProducts = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Get list findAllProducts success!',
            metadata: await ProductServiceV2.findAllProducts(req.query)
        }).send(res)
    })

    findProduct = asyncHandler(async (req, res, next) => {
        new SuccessResponse({
            message: 'Get list findAllProducts success!',
            metadata: await ProductServiceV2.findProduct({
                product_id : req.params.productId
        })
        }).send(res)
    })

}

module.exports = new ProductController()
