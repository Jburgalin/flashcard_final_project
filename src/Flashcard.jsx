// flashcard component
import React, { useState, useEffect } from "react";
import "./Flashcard.css";

export default function Flashcard({ question, answer, resetTrigger }) {
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    setShowAnswer(false);
  }, [resetTrigger]);

  return (
    <div className="flashcard">
      <div className="flashcard-text">
        <h2 dangerouslySetInnerHTML={{ __html: showAnswer ? answer : question }} />
    </div>
      <button className="flip-button" onClick={() => setShowAnswer((prev) => !prev)} >
        Flip Card
      </button>  
    </div>
   );
 }