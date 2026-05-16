const router = require("express").Router();

const Note = require("../models/Note");

router.post("/", async (req, res) => {

    try {

        const note = await Note.create(req.body);

        res.json(note);

    } catch (error) {

        res.status(500).json(error.message);
    }
});

router.get("/", async (req, res) => {

    try {

        const notes = await Note.find().sort({
            updatedAt: -1
        });

        res.json(notes);

    } catch (error) {

        res.status(500).json(error.message);
    }
});

router.patch("/:id", async (req, res) => {

    try {

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(note);

    } catch (error) {

        res.status(500).json(error.message);
    }
});

router.post("/:id/summary", async (req, res) => {

    try {

        const note = await Note.findById(
            req.params.id
        );

        const text = `
Summary:
${note.content.substring(0, 120)}...

Action Items:
- Review the note
- Complete pending tasks
- Follow project deadline
        `;

        note.summary = text;

        await note.save();

        res.json({
            summary: text
        });

    } catch (error) {

        console.log(error);

        res.status(500).json(error.message);
    }
});

router.get("/shared/:id", async (req, res) => {

    try {

        const note = await Note.findById(
            req.params.id
        );

        if (!note.public) {

            return res.status(403).json(
                "Private Note"
            );
        }

        res.json(note);

    } catch (error) {

        res.status(500).json(error.message);
    }
});

module.exports = router;