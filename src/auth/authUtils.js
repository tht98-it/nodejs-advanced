// @ts-nocheck

'use strict'

const JWT = require('jsonwebtoken')
const { asyncHandler } = require('./checkAuth')
const { AuthFailureError, NotFoundError } = require('../core/error.response')
const KeyTokenService = require('../services/keyToken.service')

const HEADER = {
    API_KEY: 'x-api-key',
    CLIENT_ID: 'x-client-id',
    AUTHORIZATION: 'authorization',
    REFRESHTOKEN: 'x-rtoken-id'
}

const createTokenPair = async (payload, publicKey, privateKey) => {
    try {
        const accessToken = await JWT.sign(payload, publicKey, {
            expiresIn: '2 days'
        })

        const refreshToken = await JWT.sign(payload, privateKey, {
            expiresIn: '7 days'
        })

        JWT.verify(accessToken, publicKey, (err, decode) => {
            if (err) {
                console.log('error verify', err)
            }
            else {
                console.log('decode verify', decode)
            }
        })

        return { accessToken, refreshToken }
    }

    catch (error) {
        console.log('Error', error)
    }
}

const authenticationV2 = asyncHandler(async (req, res, next) => {
    const userId = req.headers[HEADER.CLIENT_ID]
    if (!userId) throw new AuthFailureError('Invalid Request: Missing Client ID')

    const keyStore = await KeyTokenService.findByUserId(userId)
    if (!keyStore) throw new NotFoundError('Not found KeyStore for this user')

    const refreshToken = req.headers[HEADER.REFRESHTOKEN]

    if (refreshToken) {
        try {
            const decodeUser = await verifyJWT(refreshToken, keyStore.privateKey);
            console.log('refreshToken',refreshToken)
            console.log('aaa',keyStore.privateKey)
            console.log('decodeUser',decodeUser)
            if (userId !== decodeUser.userId) {
                throw new AuthFailureError('Invalid UserId in Token')
            }
            req.keyStore = keyStore
            req.user = decodeUser
            req.refreshToken = refreshToken
            return next()
        } catch (err) {
            throw err
        }
    }

    const accessToken = req.headers[HEADER.AUTHORIZATION]
    if (!accessToken) throw new AuthFailureError('Invalid Request: Missing Access Token')

    try {
        const decodeUser = await verifyJWT(accessToken, keyStore.publicKey);
        if (userId !== decodeUser.userId) {
            throw new AuthFailureError('Invalid UserId in Token')
        }
        req.keyStore = keyStore
        req.user = decodeUser
        return next()
    } catch (error) {
        throw error
    }
})

const verifyJWT = async (token, keySecret) => {
    return await JWT.verify(token, keySecret)
}

module.exports = { authenticationV2, createTokenPair, verifyJWT }