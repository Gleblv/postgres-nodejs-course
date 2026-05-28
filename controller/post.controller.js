const db = require('../db.js');

class PostController {
    async createPost(req, res) {
        const {userId, title, content} = req.body;

        const newPost = await db.query(`INSERT INTO post (user_id, title, content) values ($1, $2, $3) RETURNING *`, [userId, title, content]);

        res.json(newPost.rows[0]);
    }

    async getPostByUser(req, res) {
        const id = req.query.id;

        const posts = await db.query('SELECT * FROM post WHERE user_id = $1', [id]);

        res.json(posts.rows);
    }
}

module.exports = new PostController();