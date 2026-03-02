'use strict'

const { asyncHandler } = require("../auth/checkAuth")
const AccessService = require("../services/access.service")

const { CREATED, SuccessResponse } = require("../core/success.response")
class AccessController {

    handlerRefreshToken = asyncHandler(async (req , res , next) => {
        console.log('req',req) 
        new SuccessResponse({
            message: 'Get token success!',
            metadata : await AccessService.handleRefreshTokenV2({
                refreshToken : req.refreshToken,
                user : req.user,
                keyStore : req.keyStore
            })
        }).send(res)
    })

    logout = asyncHandler(async (req , res , next) => {
        new SuccessResponse({
            message: 'Logout success!',
            metadata : await AccessService.logout(req.keyStore)
        }).send(res)
    })
    
    login = asyncHandler(async (req , res , next) => {
        new SuccessResponse({
            message: 'Login success!',
            metadata : await AccessService.login(req.body)
        }).send(res)
    })
    signUp = asyncHandler(async (req, res, next) => {
        new CREATED({
            message : 'Registered OK!',
            metadata : await AccessService.signUp(req.body),
            options : {
                limit : 10
            }
        }).send(res)
    })
}

module.exports = new AccessController()