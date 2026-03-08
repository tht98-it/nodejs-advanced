'use strict'

const _ = require('lodash')

const getInfoData = ({ fields = [] , object = {}}) => {
    return _.pick(object , fields)
}

const getObjectData = (select = []) => {
    return Object.fromEntries(select.map(el => [el , 1]))
}

const unGetObjectData = (select = []) => {
    return Object.fromEntries(select.map(el => [el , 0]))
}

module.exports = {
    getInfoData,
    getObjectData,
    unGetObjectData
}