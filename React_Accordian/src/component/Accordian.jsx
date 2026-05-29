import {  useEffect, useState } from "react";
import faq from "../API/faq.json";
import FAQ from "./FAQ";

const Accordian = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    setData(faq);
  }, []);

  console.log(data);

  //! Implement show one at a time feature
  const [active, setActive] = useState(false);
  const onToggle = (id) =>{
    setActive(active == id ? false : id);
  }
  

  return (
    <>
      <h1>Accordian</h1>
      <ul className="main-section">
        {data.map((curEle) => {
          return (
            <FAQ
              key={curEle.id}
              curEle={curEle}  
              active = {active === curEle.id}
              onToggle={onToggle}            
            />
          );
        })}
      </ul>
    </>
  );
};

export default Accordian;
