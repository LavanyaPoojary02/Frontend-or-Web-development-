import {useState} from "react";
const questions=[{
    question:"What does HTML stand for?",
    options:[
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Tool Multi Language",
        "Home Text Markup Language"
    ],
    answer:"Hyper Text Markup Language",

}];
function App() {
    const [isStarted,setIsStarted]=useState(false);
    const [currentQuestion,setCurrentQuestion]=useState(0);
    const [selectedAnswer,setSelectedAnswer]=useState(null);
    const [score,setScore]=useState(0);
    const [isFinished, setIsFinished] = useState(false);
    function checkAnswer() {
    if (selectedAnswer === null) {
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        setScore(score + 1);
    }

    setIsFinished(true);
}
    return(<div>
        {isStarted ? (
    <div>
{isFinished ? (
    <div>
        <h2>Quiz Completed!</h2>
        <p>Your Score: {score}</p>
    </div>
) : (
    <div>
        <h2>{questions[currentQuestion].question}</h2>

        {questions[currentQuestion].options.map((option) => (
            <button
                className={selectedAnswer === option ? "selected" : "normal"}
                onClick={() => setSelectedAnswer(option)}
            >
                {option}
            </button>
        ))}

        <button onClick={checkAnswer}>Submit Answer</button>
    </div>
)}
    </div>
) : (
    <div>
    <h1>Quiz App</h1>
        <p>Test your knowledge with our interactive quiz!</p>
        <button onClick={() => setIsStarted(true)}>Start Quiz</button>
        </div> 
    
)}
        </div>
   );
    
}export default App;