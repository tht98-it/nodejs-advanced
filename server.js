const app = require("./src/app")

const PORT = process.env.PORT || 3056

const server = app.listen(PORT , () => {
    console.log(`Project started in port ${PORT}`)
})

// process.on('SIGINT', () => {
//     server.close(() => {
//         console.log('Exit Server Express')
//     })
// })