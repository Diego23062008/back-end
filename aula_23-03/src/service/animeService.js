const Animes = [
    {
        id: 1, name: 'Naruto', genero: 'Shonen', episodes: 220
    }
    , {
        id: 2, name: 'One Piece', genero: 'Shonen', episodes: 1000
    }
    , {
        id: 3, name: 'Death Note', genero: 'Shonen', episodes: 37
    }
    , {
        id: 4, name: 'Attack on Titan', genero: 'Shonen', episodes: 75
    }
    , {
        id: 5, name: 'Fullmetal Alchemist: Brotherhood', genero: 'Shonen', episodes: 64
    }
]

class AnimeService {
    getAll() {
        return Animes
    }
    getById(id) {
        return Animes.find((anime) => anime.id === parseInt(id))
    }
}

export const animeService = new AnimeService()