import express from 'express'
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

const app = express()


app.use(express.json())

app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.post("/users", async (req, res) => {
    try {

        const user = await prisma.user.create({
            data: { 
                name : req.body.name,
                email: req.body.email,
                age  : req.body.age
             }
        })
        res.status(201).json({ message: "Usuário criado com sucesso", data: user })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

app.delete("/users/:id", async (req, res) => {
    try {
        const { id } = req.params
        await prisma.user.delete({
            where: { id }
        })
        res.json({ message: `Usuário ${id} deletado com sucesso` })
    } catch (error) {
        res.status(404).json({ error: error.message })
    }
})

app.listen(3000)