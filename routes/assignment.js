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

/* Update Operation */

/* Delete Operation */

module.exports = router;