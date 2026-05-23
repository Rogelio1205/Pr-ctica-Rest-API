import 'dotenv/config'
import { connectDB } from '../utils/db.js'
import { hashPassword } from '../utils/hash.js'

const updatePasswords = async () => {
    const client = await connectDB()

    const result = await client.query('SELECT id, password FROM users')

    for (const user of result.rows) {
        if (user.password.includes(':')) {
            console.log(`Usuario ${user.id} ya tiene contraseña segura, saltando...`)
            continue
        }

        const newHash = hashPassword(user.password)

        await client.query(
            'UPDATE users SET password = $1 WHERE id = $2',
            [newHash, user.id]
        )
        console.log(`Usuario ${user.id} actualizado`)
    }

    console.log('Migración completada')
    await client.end()
}

updatePasswords()