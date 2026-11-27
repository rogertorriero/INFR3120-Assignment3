let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Connect my router with my model
let Assignment = require('../models/assignment');

/* Read Operation */
router.get('/', async(req, res, next) => {
    try {
        const Assignmentlist = await Assignment.find();
        res.render('Assignments/list', {
            title: 'Assignments',
            Assignmentlist: Assignmentlist
        })
    }
    catch(err) {
        console.log(err);
        next(err);
    }
})

/* Create Operation */

// GET the Add Assignment page
router.get('/add', (req, res, next) => {
    res.render('Assignments/add', {
        title: 'Add Assignment'
    });
});

// POST a new assignment to the database
router.post('/add', async(req, res, next) => {
    try {
        let newAssignment = new Assignment({
            "name": req.body.name,
            "course": req.body.course,
            "dueDate": req.body.dueDate,
            "priority": req.body.priority,
            "status": req.body.status
        });

        await newAssignment.save();
        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Update Operation */

// GET the Edit Assignment page
router.get('/edit/:id', async(req, res, next) => {
    try {
        let id = req.params.id;
        const assignment = await Assignment.findById(id);

        if (!assignment) {
            return res.sendStatus(404);
        }

        res.render('Assignments/edit', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

// POST the updated assignment
router.post('/edit/:id', async(req, res, next) => {
    try {
        let id = req.params.id;

        let updatedAssignment = {
            "name": req.body.name,
            "course": req.body.course,
            "dueDate": req.body.dueDate,
            "priority": req.body.priority,
            "status": req.body.status
        };

        const result = await Assignment.updateOne(
            {_id: id},
            updatedAssignment,
            {runValidators: true}
        );

        if (result.matchedCount === 0) {
            return res.sendStatus(404);
        }

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Delete Operation */

// GET the Edit Assignment page
router.get('/edit/:id', async(req, res, next) => {
    try {
        let id = req.params.id;
        const assignment = await Assignment.findById(id);

        if (!assignment) {
            return res.sendStatus(404);
        }

        res.render('Assignments/edit', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

// POST the updated assignment
router.post('/edit/:id', async(req, res, next) => {
    try {
        let id = req.params.id;

        let updatedAssignment = {
            "name": req.body.name,
            "course": req.body.course,
            "dueDate": req.body.dueDate,
            "priority": req.body.priority,
            "status": req.body.status
        };

        const result = await Assignment.updateOne(
            {_id: id},
            updatedAssignment,
            {runValidators: true}
        );

        if (result.matchedCount === 0) {
            return res.sendStatus(404);
        }

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Delete Operation */

// Delete an assignment from the database
router.post('/delete/:id', async(req, res, next) => {
    try {
        let id = req.params.id;

        const result = await Assignment.deleteOne({_id: id});

        if (result.deletedCount === 0) {
            return res.sendStatus(404);
        }

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

module.exports = router;

