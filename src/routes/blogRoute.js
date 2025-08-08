const express = require('express');

const router = express.Router();
const posts = [
    {
        "userId": 1,
        "id": 1,
        "title": "are or make repel provide blinded except option reprehend",
        "body": "because and undertakes\ntakes upon the objections that follow expeditiously and when\nreprehends the annoyances as which all\nour things are but are things happen to the architect"
    },
    {
        "userId": 1,
        "id": 2,
        "title": "who is being",
        "body": "is things in time of life\nsequent are nothing reprehensible pain blessed those pains neither\nflee flattery pleasure further or nothing annoyance as rejecting\nwho open not debts we can who neither unless nothing"
    },
    {
        "userId": 1,
        "id": 3,
        "title": "she repels troubles as if she were exercising herself or",
        "body": "and just but what right\npleasure blinded all choosing or to\npleasure pains or accusing who is born\nmoles further his hatred and work and wants or"
    },
    {
        "userId": 1,
        "id": 4,
        "title": "he is blind",
        "body": "any and often rejecting pleasure to obtain\nis love but assuming provide things blame\nwho here benefits do not know the thing is held pain and pain itself right\nwho are pleasure things there want"
    }
]

// GET for all posts
router.get('/', (req, res) => {
    res.send(posts);
});

// GET for single post
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const singlePost = posts.find(post => post.id === parseInt(id));

    res.send(singlePost);
})

// POST method
router.post('/', (req, res) => {
    const { userId, id, title, body } = req.body
    const newPost = { userId, id: posts.length + 1, title, body };
    posts.push(newPost);

    res.send("Created a new post");
})

module.exports = router;