//toque tudo para animeService.js


import express from 'express'
import { animeService as animeService } from '../service/animeService.js'

const route = express.Router()


route.get("/", (req, res) => {
    res.json(animeService.getAll())
})

route.get("/:id", (req, res) => {
    const { id } = req.params

    const anime = animeService.getById(id)
    if (!anime) {
        res.status(404).json({ message: "Anime não encontrado" })
    }

    res.json(anime)
})

export default route