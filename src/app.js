import express from 'express'

const app = express()

app.get("/health", (req, res) => {
    res.send("Status Backend Working")
})
app.get("/", (req, res) => {
    res.send("Main page")
})

export default app