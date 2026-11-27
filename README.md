# Assignment 3: Assignment Tracker

## Project Description

Assignment Tracker is a web application that helps students organize their assignments and keep track of upcoming deadlines. Users can add, view, edit and delete assignments in one place.

This application was developed for my Assignment 3 for the class INFR3120 – Web and Script Programming, Assignment 3.

## Features

- View a list of assignments.
- Add new assignments.
- Edit existing assignments.
- Delete assignments with a confirmation message.
- Track course names, due dates, priorities and completion statuses.
- Responsive website design using Bootstrap.

## Technologies Used

- Node.js
- ExpressJS
- MongoDB Atlas
- Mongoose
- EJS
- Bootstrap
- Font Awesome
- CSS
- Git and GitHub

## Installation

1. Clone the GitHub repository.
2. Run `npm install` to install the dependencies.
3. Create a `.env` file in the root directory.
4. Set `MONGODB_URI` to a valid MongoDB connection string.
5. Run `npm start` to start the application.
6. Open http://localhost:3000.

## Security

Database credentials are stored in a `.env` file. The `.gitignore` file prevents database credentials and the node_modules folder from being uploaded to GitHub.

## References and Acknowledgements

- INFR3120 – MEAN Stack Development lecture slides.
- INFR3120 – MongoDB lecture slides.
- INFR3120 – MongoDB Cloud Deployment tutorial.
- INFR3120 – CRUD Part-1 in-class project.
- INFR3120 – WebProject in-class example.
- INFR3120 – Registration and login EJS examples.
- Bootstrap: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/
- ExpressJS: https://expressjs.com/
- Mongoose: https://mongoosejs.com/

The application structure, routing conventions and EJS templates were adapted from the in-class examples. Custom styling was added to give the Assignment Tracker a different appearance.
