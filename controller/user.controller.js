const db = require('../db.js');

class UserController {
    async createUser(req, res) {
        const {name, surname} = req.body;

        const newUser = await db.query(`INSERT INTO person (name, surname) values ($1, $2) RETURNING *`, [name, surname]);

        res.json(newUser.rows[0]);
    }

    async getUsers(req, res) {
        const users = await db.query('SELECT * from person');

        res.json(users.rows);
    }

    async getOneUser(req, res) {
        const id = req.params.id;

        const user = await db.query('SELECT * FROM person WHERE id = $1', [id]);

        res.json(user.rows);
    }

    async updateUser(req, res) {
        const {id, name, surname} = req.body;

        const updatedUser = await db.query('UPDATE person SET name = $1, surname = $2 WHERE id = $3 RETURNING *', [name, surname, id]);

        res.json(updatedUser.rows);
    }

    async deleteUser(req, res) {
        const id = req.params.id;

        const deltedUser = await db.query('DELETE FROM person WHERE id = $1', [id]);

        res.json(deltedUser.rows);
    }
}

module.exports = new UserController();