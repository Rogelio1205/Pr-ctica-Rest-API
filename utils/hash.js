import crypto from 'crypto'

export const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString('hex')  // sal aleatoria de 32 chars
    const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha256').toString('hex')
    return `${salt}:${hash}`  // guardamos sal:hash juntos en la BD
}
export const comparePassword = (password, stored) => {
    const [salt, hash] = stored.split(':')
    const hashInput = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha256').toString('hex')
    return hashInput === hash
}