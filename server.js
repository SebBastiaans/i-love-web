import express from 'express'
import { Liquid } from 'liquidjs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import projects from './data/projects.json' with { type: 'json' }
import journal from './data/journal.json' with { type: 'json' }

const __dirname = dirname(fileURLToPath(import.meta.url))

const app = express()

const engine = new Liquid({
    root: join(__dirname, 'views'),
    extname: '.liquid'
})

app.engine('liquid', engine.express())
app.set('view engine', 'liquid')
app.set('views', join(__dirname, 'views'))

app.use('/static/atelier', express.static(join(__dirname, 'atelier')))

app.get('/', (_req, res) => res.redirect('/atelier'))

app.get('/atelier', (_req, res) => {
    res.render('atelier', { projects, journal })
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server draait op http://localhost:${PORT}`)
})
