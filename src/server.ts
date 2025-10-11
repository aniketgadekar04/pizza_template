import { Config } from './config/index'
import app from './app'

console.log(Config.PORT)

const startServer = () => {
    const PORT = Config.PORT

    try {
        app.listen(PORT, () => console.log(`server started at ${PORT}`))
    } catch (err) {
        console.log(err)
        process.exit(1)
    }
}

startServer()
