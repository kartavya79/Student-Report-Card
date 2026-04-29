# Student Report Card

This is a simple React application for managing student marks. It allows users to add students, view their score, check pass/fail status, and update marks from the table.

## Output

![Student Report Card Output](screenshots/student-report-card-output.png)

## Features

- Add a student name and score.
- Display total students, passed students, and average score.
- Show student records in a clean table layout.
- Update student scores.
- Automatically show pass or fail status based on the score.
- Responsive design for desktop and mobile screens.

## Technologies Used

- React
- Vite
- JavaScript
- CSS

## Passing Criteria

A student is marked as:

- `Pass` if the score is 40 or above.
- `Fail` if the score is below 40.

## How to Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Project Structure

```text
student-report-card/
|-- screenshots/
|   `-- student-report-card-output.png
|-- src/
|   |-- components/
|   |   |-- AddStudentForm.jsx
|   |   |-- Header.jsx
|   |   |-- StudentRow.jsx
|   |   `-- StudentTable.jsx
|   |-- App.css
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- package.json
`-- README.md
```
