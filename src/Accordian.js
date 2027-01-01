import {useState} from "react";
import "./accordian.css";

function Accordian() {
  const [isExpanded, setIsExpanded] = useState({});

  const accrodianItems = [
    {
      id: "htmlId", title: "HTML", description: "The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser."
    },
    { id: "cssId", title: "CSS", description: "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language like HTML." },
    { id: "javascriptId", title: "Javascript", description: "JavaScript is a programming language that conforms to the ECMAScript specification." }
  ]

  const handleClick = (id) => {
    setIsExpanded((prev) => {
      return {
        ...prev,
        [id]: !prev[id]
      }
    })
  }

  return (<>
    {
      accrodianItems && accrodianItems.map((item) => {
       return <div  className="accordion-item" key = {item.id}>
          <button className={isExpanded[item.id]?"open-arrow":"close-arrow"} onClick={(e) => handleClick(item.id)}>{item.title}</button>
          <div className = "accordian-description" style = {{display : isExpanded[item.id] ? "block" : "none"}}>{item.description}</div>
        </div>
      })
    }
  </>)
}
export default Accordian;
