import { Config } from './config/index'
import app from './app'
import logger from './config/logger'

console.log(Config.PORT)

const startServer = () => {
    const PORT = Config.PORT

    try {
        app.listen(PORT, () => {
            logger.info('Server Listning on port', { port: PORT })
        })
    } catch (err) {
        console.log(err)
        process.exit(1)
    }
}

startServer()
