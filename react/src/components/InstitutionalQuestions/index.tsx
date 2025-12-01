import React from "react";
import { index as RichText } from "vtex.rich-text";

import { schema } from "./schema";
import { InstitutionalQuestionsProps } from "./types";

export const InstitutionalQuestions: StorefrontFunctionComponent<InstitutionalQuestionsProps> =
  ({ questions }) => {
    const [currentQuestion, setCurrentQuestion] = React.useState("");
    // const [accordionHeight, setAccordionHeight] = React.useState(0);

    function toggleAccordion(question: string) {
      if (currentQuestion !== question) {
        setCurrentQuestion(question);
        // setAccordionHeight(accordionRef.current.offsetHeight);
      } else {
        setCurrentQuestion("");
      }
    }

    return (
      <ul className="collapse-list">
        {questions &&
          questions?.map(({ question, answers }, index) => (
            <li
              key={index}
              className={
                currentQuestion === question ? "jsOpen" : undefined
              }
            >
              <h3 onClick={() => toggleAccordion(question)}>
                {question}
              </h3>
              <div>
                {answers?.map(({ answer }, index) => (
                  <p key={index}>
                    {answer && <RichText text={answer} />}
                  </p>
                ))}
              </div>
            </li>
          ))}
      </ul>
    );
  };

InstitutionalQuestions.schema = schema;
