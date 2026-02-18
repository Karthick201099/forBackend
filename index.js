require('dotenv').config()
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const { connect } = require('mongoose')
const { PORT, DB } = require('./src/config')
const router = require('./src/routes')


const app = express()
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

app.use(cors())
app.use(bodyParser.json())

const port = PORT || 5000

app.get('/', (req, res) => {
  return res.json({ message: 'server started' })
})

app.use('/api', router)

const startApp = async () => {
  try {
    await connect(DB)

    console.log('successfully connected with the database')

    app.listen(port, () => console.log(`Server started on port ${port}`))
  } catch (err) {
    console.log(`Unable to connect with Database \n${err}`)
    startApp()
  }
}

startApp()
