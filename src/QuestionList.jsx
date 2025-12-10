const QuestionList = (props) => {
  const questions = props.question;
  const options = props.option;
  
  const handelClick = props.handelClick;
  const currentAnswer = props.currentAnswer;
  return (
    <>
      <div>
        <h1>{questions}</h1>
        {options.map((option, index) => {
          return (
            <li
              key={index}
              onClick={() => handelClick(option)}
              className={currentAnswer === option ? "selected" : ""}
            >
              {option}
            </li>
          );
        })}
      </div>
    </>
  );
};

export default QuestionList;
