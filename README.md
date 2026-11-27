
# Spring Boot + React Task Manager

A full-stack task management application built with
Java, Spring Boot, React, and an H2 database.

## Features

- Create new tasks
- View saved tasks
- Mark tasks as completed or incomplete
- Delete tasks
- Store tasks in an H2 database
- Handle API errors
- Display task completion progress

## Technologies

### Backend
- Java
- Spring Boot
- Spring Data JPA
- H2 Database
- Maven

### Frontend
- React
- JavaScript
- Vite
- CSS
- Fetch API

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tasks | Retrieve all tasks |
| POST | /tasks | Create a task |
| PUT | /tasks/{id} | Update a task |
| DELETE | /tasks/{id} | Delete a task |

## Running the Application

### Backend
1. Open the `backend` folder in IntelliJ IDEA.
2. Run `TaskmanagerApplication.java`.
3. Spring Boot starts on port 8080.

### Frontend
1. Open the `frontend` folder in a terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

Both applications must be running.

## Example API Request

POST /tasks

Request body:

{
  "title": "Learn React",
  "completed": false
}

## What I Learned

- Creating REST APIs using Spring Boot
- Performing CRUD operations with Spring Data JPA
- Persisting Java entities in an H2 database
- Managing state using React hooks
- Connecting React to a backend using Fetch API
- Handling HTTP errors and asynchronous requests
- Configuring a Vite development proxy
