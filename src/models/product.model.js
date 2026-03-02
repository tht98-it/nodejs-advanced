// @ts-nocheck
'use strict'

const mongoose = require('mongoose'); // Import chuẩn
const { Schema, model } = mongoose;
const slugify = require('slugify')

const COLLECTION_NAME = 'Products'
const COLLECTION_CLOTHING_NAME = 'Clothings'
const COLLECTION_ELECTRONIC_NAME = 'Electronics'
const COLLECTION_FURNITURE_NAME = 'Furnitures' // Đã sửa Fornitures -> Furnitures

const DOCUMENT_NAME = 'Product'
const DOCUMENT_CLOTHING_NAME = 'Clothing'
const DOCUMENT_ELECTRONIC_NAME = 'Electronic'
const DOCUMENT_FURNITURE_NAME = 'Furniture' // Đã sửa Forniture -> Furniture

// Schema chung cho các loại sản phẩm con (kế thừa)
const baseProductSchema = {
    product_shop: { type: Schema.Types.ObjectId, ref: 'Shop', required: true }
}

var productSchema = new Schema({
    product_name: { type: String, required: true },
    product_thumb: { type: String, required: true },
    product_description: String,
    product_slug: String,
    product_price: { type: Number, required: true },
    product_quantity: { type: Number, required: true, min: 0 },
    // Sửa lại enum cho khớp với chính tả mới
    product_type: { type: String, required: true, enum: ['Electronics', 'Clothings', 'Furnitures'] },
    product_shop: { type: Schema.Types.ObjectId, ref: 'Shop' },
    product_attributes: { type: Schema.Types.Mixed, required: true },
    product_ratingAverage: {
        type: Number,
        default: 4.5,
        min: [1, 'Rating must be above 1.0'],
        max: [5, 'Rating must be above 5.0'],
        set: (val) => Math.round(val * 10) / 10
    },
    product_variations: {
        type: Array,
        default: []
    },
    isDraft: {
        type: Boolean,
        default: true,
        index: true,
        select: false 
    },
    isPublish: {
        type: Boolean,
        default: false,
        index: true,
        select: false 
    }
}, {
    collection: COLLECTION_NAME,
    timestamps: true
});


productSchema.pre('save', async function() { 
    console.log('--- Middleware running for:', this.product_name);

    if (this.isModified('product_name')) {
        this.product_slug = slugify(this.product_name, { lower: true });
    }
});

const clothingSchema = new Schema({
    ...baseProductSchema,
    branch: { type: String, required: true },
    size: String,
    material: String
}, {
    collection: COLLECTION_CLOTHING_NAME,
    timestamps: true
})

const electronicSchema = new Schema({
    ...baseProductSchema,
    manufacturer: { type: String, required: true },
    model: String,
    color: String
}, {
    collection: COLLECTION_ELECTRONIC_NAME,
    timestamps: true
})

const furnitureSchema = new Schema({
    ...baseProductSchema,
    branch: { type: String, required: true },
    size: String,
    material: String
}, {
    collection: COLLECTION_FURNITURE_NAME, // Dùng biến đã sửa
    timestamps: true
})

module.exports = {
    product: model(DOCUMENT_NAME, productSchema),
    clothing: model(DOCUMENT_CLOTHING_NAME, clothingSchema),
    electronic: model(DOCUMENT_ELECTRONIC_NAME, electronicSchema),
    furniture: model(DOCUMENT_FURNITURE_NAME, furnitureSchema) // Export đúng tên
};