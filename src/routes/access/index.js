'use strict'

const express = require('express')
const accessController = require('../../controllers/access.controller');
const app = require('../../app');
const router = express.Router()
const { asyncHandler } = require('../../auth/checkAuth');
const { authenticationV2 } = require('../../auth/authUtils');

router.post('/shop/signup', asyncHandler(accessController.signUp))
router.post('/shop/login', asyncHandler(accessController.login))

router.use(authenticationV2)

router.post('/shop/logout', asyncHandler(accessController.logout))
router.post('/shop/handlerRefreshToken' , asyncHandler(accessController.handlerRefreshToken))
module.exports = router