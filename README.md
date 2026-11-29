# Assignment Tracker

## Project Description

Assignment Tracker is a web application that helps students organize their assignments and keep track of upcoming deadlines. Users can add, view, edit and delete assignments while tracking their course names, due dates, priorities and completion statuses.

## Live Website

https://assignment-tracker-0jja.onrender.com

## Features

- Create, view, update and delete assignments.
- Delete confirmation message to prevent accidental deletion.
- Colour-coded priority levels: High, Medium and Low.
- Colour-coded assignment statuses: Pending, In Progress and Completed.
- Dynamic due date colours based on the number of days remaining.
- Deadline legend explaining the different due date colours.
- Overdue assignment indicators.
- Green priority, status and deadline indicators for completed assignments.
- Bold assignment names for improved readability.
- Responsive website design using Bootstrap.
- Shared navigation bar and footer.

## Technologies Used

- Node.js
- ExpressJS
- MongoDB Atlas
- Mongoose
- EJS
- Bootstrap
- Font Awesome
- HTML and CSS
- JavaScript
- Git and GitHub
- Render

## Installation

1. Clone the GitHub repository.
2. Run `npm install` to install the required dependencies.
3. Create a `.env` file in the root directory.
4. Set `MONGODB_URI` to a valid MongoDB Atlas connection string.
5. Run `npm start` to start the application.
6. Open http://localhost:3000 in a web browser.

## Cloud Deployment

The application is hosted on Render and connected to a MongoDB Atlas database. Render retrieves the application code from GitHub and uses environment variables to establish the database connection.

## Security

Database credentials are stored in environment variables rather than directly in the application code. The `.gitignore` file prevents the `.env` file and node_modules folder from being uploaded to GitHub.

MongoDB Atlas network access is configured to allow connections from Render's outbound IP ranges.

## Testing

The application was tested through its deployed Render website.

The following functionality was successfully tested:

- MongoDB Atlas connectivity
- Creating assignments
- Viewing assignments
- Updating assignments
- Deleting assignments
- Delete confirmation messages
- Priority and status colour coding
- Dynamic due date styling
- Assignment dashboard

## References and Acknowledgements

- INFR3120 – MEAN Stack Development lecture slides
- INFR3120 – MongoDB lecture slides
- INFR3120 – MongoDB Cloud Deployment tutorial
- INFR3120 – CRUD Part-1 in-class project
- INFR3120 – WebProject in-class example
- INFR3120 – Registration and login EJS examples
- Bootstrap: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/
- ExpressJS: https://expressjs.com/
- Mongoose: https://mongoosejs.com/
- MongoDB Atlas: https://www.mongodb.com/atlas
- Render: https://render.com/

The application structure, routing conventions and EJS templates were adapted from in-class examples. Additional styling and conditional formatting were implemented to improve the appearance and functionality of the Assignment Tracker.

