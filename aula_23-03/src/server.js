// importa o módulo express para criar o servidor web e o módulo route para definir as rotas relacionadas aos animes
import express from 'express'
// import { animeService as animeService } from '../services/animeService.js'
import route from './routes/animeRoutes.js'
// cria uma instância do express para configurar o servidor e define a porta onde o servidor irá rodar
const app = express()
// define a porta onde o servidor irá rodar
const port = 5000


// define a rota raiz "/" para responder com "Hello World!" quando acessada
app.get('/', (req, res) => {
    // envia a resposta "Hello World!" para o cliente
    res.send('Hello World!')
})
// define a rota "/animes" para usar as rotas definidas em animeRoutes.js
app.use("/animes", route)

// inicia o servidor na porta 5000 e exibe uma mensagem no console quando estiver rodando
app.listen(port, () => {
    // exibe uma mensagem no console indicando que o servidor está rodando
    console.log(`Aplicação rodando em http://localhost:${port}`)
})
