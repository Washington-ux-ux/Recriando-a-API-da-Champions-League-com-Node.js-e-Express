import { playerModel } from "../models/player-model"
import { StatisticsModel } from "../models/statistics-model";

const database: playerModel[] = [
    {
        id: 1,
        name: "Messi",
        club: "Inter Miami CF",
        nationality: "Argentine",
        position: "Forward",
        statistics: {   
            Overall: 95,
            Pace: 94,
            Shooting: 92,
            Passing: 91,
            Dribbling: 94,
            Defending: 46,
            Physical: 93
        }
    },
    {
        id: 2,
        name: "Cristiano Ronaldo",
        club: "Al-Nassr",
        nationality: "Portuguese",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 87,
            Shooting: 94,
            Passing: 82,
            Dribbling: 88,
            Defending: 34,
            Physical: 91
        }
    },
    {
        id: 3,
        name: "Kylian Mbappé",
        club: "PSG",
        nationality: "French",
        position: "Forward",
        statistics: {
            Overall: 94,
            Pace: 97,
            Shooting: 90,
            Passing: 80,
            Dribbling: 92,
            Defending: 36,
            Physical: 85
        }
    },
    {
        id: 4,
        name: "Kevin De Bruyne",
        club: "Manchester City",
        nationality: "Belgian",
        position: "Midfielder",
        statistics: {
            Overall: 92,
            Pace: 74,
            Shooting: 86,
            Passing: 93,
            Dribbling: 88,
            Defending: 64,
            Physical: 78
        }
    },
    {
        id: 5,
        name: "Erling Haaland",
        club: "Manchester City",
        nationality: "Norwegian",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 89,
            Shooting: 95,
            Passing: 70,
            Dribbling: 80,
            Defending: 45,
            Physical: 94
        }
    },
    {
        id: 6,
        name: "Neymar Jr",
        club: "Al-Hilal",
        nationality: "Brazilian",
        position: "Forward",
        statistics: {
            Overall: 91,
            Pace: 91,
            Shooting: 85,
            Passing: 86,
            Dribbling: 94,
            Defending: 37,
            Physical: 60
        }
    },
    {
        id: 7,
        name: "Virgil van Dijk",
        club: "Liverpool",
        nationality: "Dutch",
        position: "Defender",
        statistics: {
            Overall: 90,
            Pace: 77,
            Shooting: 60,
            Passing: 75,
            Dribbling: 72,
            Defending: 92,
            Physical: 90
        }
    },
    {
        id: 8,
        name: "Luka Modrić",
        club: "Real Madrid",
        nationality: "Croatian",
        position: "Midfielder",
        statistics: {
            Overall: 89,
            Pace: 74,
            Shooting: 76,
            Passing: 90,
            Dribbling: 88,
            Defending: 72,
            Physical: 65
        }
    },
    {
        id: 9,
        name: "Mohamed Salah",
        club: "Liverpool",
        nationality: "Egyptian",
        position: "Forward",
        statistics: {
            Overall: 90,
            Pace: 93,
            Shooting: 89,
            Passing: 81,
            Dribbling: 89,
            Defending: 45,
            Physical: 75
        }
    },
    {
        id: 10,
        name: "Jude Bellingham",
        club: "Real Madrid",
        nationality: "English",
        position: "Midfielder",
        statistics: {
            Overall: 91,
            Pace: 82,
            Shooting: 86,
            Passing: 85,
            Dribbling: 88,
            Defending: 78,
            Physical: 84
        }
    }
];


export const findAllPlayers = async (): Promise<playerModel[]> => {
    return database
}

export const findPlayerById = async (id: number):Promise<playerModel | undefined> => {
    return database.find(player => player.id === id)
}

export const insertPlayer = async (player: playerModel) => {
    database.push(player)
}

export const deleteOnePlayer = async (id: number) => {
    const index = database.findIndex(p => p.id === id)

    if(index !== -1) {
        database.splice(index, 1)
        return true
    }

    return false
}

export const findAndModifyPlayer = async (id:number, statistics: StatisticsModel) => {
    const playerIndex = database.findIndex(p => p.id === id)

    if(playerIndex !== -1) {
        database[playerIndex].statistics = statistics
        return database[playerIndex]
    }
}