import createApp from "./app"


const port = process.env.PORT
const app = createApp()

app.listen(port, () => {
    console.log(`O servidor foi iniciado em http://localhost:${port}`)
})