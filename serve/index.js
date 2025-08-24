import express from 'express'
import session from 'express-session'
import fs from 'node:fs'
import cors from 'cors'
import jwt from 'jsonwebtoken'

const appToMapUrl = {
    'Rs6s2aHi': {
        url: "http://localhost:5173",
        name:'vue1',
        secretKey: '%Y&*VGHJKLsjkas',
        token: ""
    },
    '9LQ8Y3mB': {
        url: "http://localhost:3001",
        secretKey: '%Y&*FRTYGUHJIOKL',
        name:'vue2',
        token: ""
    },
}
const app = express()
const port = 3000
app.use(cors())
app.use(express.json())
app.use(session({
    secret: "asdsa231",
    cookie: {
        maxAge: 1000 * 60 * 10
    }
}))
const genToken = (appId) => {
    return jwt.sign({appId},appToMapUrl[appId].secretKey)
}
app.get('/login', (req, res) => {
    if (req.session.username) {
        const appId = req.query.appId
        const url = appToMapUrl[appId].url
        let token
        if (appToMapUrl[appId].token) {
            token = appToMapUrl[appId].token
        }else{
            token = genToken(appId)
            appToMapUrl[appId].token = token
        }
        res.redirect(`${url}?token=${token}`)
        return
    }
    const html = fs.readFileSync('../sso.html', 'utf-8')
    res.send(html)
})
app.get('/protect', (req, res) => {
    const {username,password,appId} = req.query
    const token = genToken(appId)
    appToMapUrl[appId].token = token
    req.session.username = username
    const url = appToMapUrl[appId].url
    res.redirect(`${url}?token=${token}`) // 携带token跳转回子应用
})
app.listen(port, () => console.log(`Example app listening on port ${port}!`))