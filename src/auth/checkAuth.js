'use strict'

const { asyncHandler } = require("../helpers/asyncHandler")
const { findById } = require("../services/apikey.service")

const HEADER = {
    API_KEY : 'x-api-key',
    AUTHORIZATION : 'authorization'
}

const apiKey = async (req, res, next) => {
    try {
        const key = await req.headers[HEADER.API_KEY]?.toString()
        
        if(!key) {
            return res.status(403).json({
                message : "Forbiden Error"
            })
       }

       const objKey = await findById(key)
       if(!objKey) {
            return res.status(403).json({
                message : 'Forbidden Error'
            })
       }
        req.objKey = objKey
        return next()
    } catch (error) {
        console.log('error',error)
    }
}

const permission = (permission) => {
    return (req , res , next) => {
        if(!req.objKey.permissions && !req.objKey.permissions.includes(permission)) {
            return res.status(403).json({
                message : 'Pemission Denied'
            })
        }
        
        return next()
    }
}

module.exports = { apiKey , permission , asyncHandler} 