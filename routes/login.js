import express from 'express'
import connection_utils from '../backend/connection_utils.js'
import general_utils from '../backend/general_utils.js'
import config from '../config.js'

const router = express.Router()

router.use((req, res, next) => {
    res.header(
        'Access-Control-Allow-Origin',
        config.access_control_allow_origin
    );

    res.header(
        'Access-Control-Allow-Credentials',
        'true'
    )

    res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS'
    );

    res.header(
        'Access-Control-Allow-Headers',
        'Content-Type'
    );

    return next();
});

router.post('/login_user', async (req, res, next) => {
    console.log('Login User Page')
    const { name, password } = req.body

    connection_utils.getLoginUser(name, password)
    .then(data => {
        if (data.length > 0) {
            connection_utils.createTokens(data[0])
            .then(tokens => {
                if (tokens.refreshToken) {
                    connection_utils.addSession(data[0], tokens.refreshToken, tokens.sessionUUID)
                    .then(isSuccess => {
                        if (!isSuccess) {
                            return res.status(401).json({ isSuccess: false, message: 'Failed to create a new session for user' })
                        }
                        res.cookie('accessToken', tokens.accessToken, { httpOnly: true, sameSite: 'none', secure: true, path: '/', domain: req.hostname })
                        res.cookie('refreshToken', tokens.refreshToken, { httpOnly: true, sameSite: 'none', secure: true, path: '/', domain: req.hostname })
                        res.json({ isSuccess: true, data: data })
                    })
                    .catch(err => {
                        return next(err)
                    })
                } else {
                    res.status(401).json({ isSuccess: false, message: 'Failed to create tokens for user' })
                }
            })
            .catch(err => {
                return next(err)
            })
        } else {
            res.status(401).json({ isSuccess: false, message: 'Invalid username or password' })
        }
    })
    .catch(err => {
        return next(err)
    })
})

router.post('/logout_user', async (req, res, next) => {
    console.log('Logout User Page')
    const refreshToken = req.cookies?.refreshToken

    if (!refreshToken) {
        return res.status(401).json({ isSuccess: false, message: 'Refresh token is missing' })
    }

    connection_utils.removeSession(refreshToken)
    .then(isSuccess => {
        if (isSuccess) {
            res.clearCookie('accessToken', { httpOnly: true, sameSite: 'none', secure: true, path: '/', domain: req.hostname })
            res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'none', secure: true, path: '/', domain: req.hostname })
            res.json({ isSuccess: true })
        } else {
            res.status(401).json({ isSuccess: false, message: 'Failed to remove session' })
        }
    })
    .catch(err => {
        return next(err)
    })
})

router.use((err, req, res, next) => {
    console.log('Error: ' + err)
    res.status(500).json({ isSuccess: false, message: err.message || 'Internal Server Error' })
})

export default router