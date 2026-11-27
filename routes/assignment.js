let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Connect my router with my model
let Assignment = require('../models/assignment');

/* Read Operation */
router.get('/', async(req, res, next) => {
    try {
        // const Assignmentlist = await Assignment.find();
        const Assignmentlist = [];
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

/* Delete Operation */

module.exports = router;