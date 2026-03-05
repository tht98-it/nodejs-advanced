'use strict'

const express = require('express')
const router = express.Router()
const { asyncHandler } = require('../../auth/checkAuth');
const { authenticationV2 } = require('../../auth/authUtils')
const productController = require('../../controllers/product.controller');

router.use(authenticationV2)

router.post("", asyncHandler(productController.createProduct))
router.post("/publish/:id" , asyncHandler(productController.publishProductByShop))
router.post("/unPublish/:id" , asyncHandler(productController.unPublishProductByShop))
router.get("/drafts/all" , asyncHandler(productController.getAllDraftsForShop))
router.get("/published/all" , asyncHandler(productController.getAllPublishForShop))

module.exports = router