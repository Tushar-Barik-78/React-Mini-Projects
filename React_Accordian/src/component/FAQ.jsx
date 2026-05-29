import React, { useState } from "react";

//! Normal accordian
// const FAQ = ({ curEle }) => {
//   const { id, question, answer } = curEle;

//   const [active, setActive] = useState(false);
//   const handelButton = () =>{
//       setActive(!active);
//   }

//   return (
//     <li key={id}>
//       <div className="accordian-grid">
//         <p>{question}</p>
//         <button
//           className={active ? "close" : ""}
//           onClick={() => handelButton()}
//         >
//           {active ? "Close" : "Show"}
//         </button>
//       </div>
//       {active && <p>Ans : {answer}</p>}
//     </li>
//   );
// };

//!

const FAQ = ({ curEle, active, onToggle }) => {
  const { id, question, answer } = curEle;

  return (
    <li key={id}>
      <div className="accordian-grid">
        <p>{question}</p>
        <button className={active ? "close" : ""} onClick={() => onToggle(id)}>
          {active ? "Close" : "Show"}
        </button>
      </div>
      {active && <p>Ans : {answer}</p>}
    </li>
  );
};

export default FAQ;
