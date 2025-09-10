# Quiz Application

This is a simple quiz application built with React. The application allows users to answer a series of questions and receive a score based on their answers.

## Project Structure

```
quiz-app
├── src
│   ├── App.jsx          # Main component managing quiz state
│   ├── index.jsx        # Entry point of the application
│   ├── components       # Contains all the components for the quiz
│   │   ├── Quiz.jsx     # Displays the quiz interface
│   │   ├── Question.jsx  # Displays individual questions
│   │   └── Result.jsx    # Displays the final score
│   ├── data             # Contains quiz questions
│   │   └── questions.js  # Exports an array of question objects
│   ├── styles           # Contains CSS styles
│   │   └── App.css      # Styles for the application
│   └── utils            # Contains utility functions
│       └── helpers.js   # Utility functions for quiz logic
├── public
│   └── index.html       # Main HTML file for the application
├── package.json         # Configuration file for npm
├── README.md            # Documentation for the project
└── .gitignore           # Files to be ignored by version control
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd quiz-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage

- Answer the questions presented in the quiz.
- After completing the quiz, your score will be displayed.
- You can refresh the page to retake the quiz.

## Contributing

Feel free to submit issues or pull requests if you have suggestions for improvements or new features.