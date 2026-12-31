import {useState} from "react";
import "./accordian.css";

function Accordian() {
  const [isExpanded, setIsExpanded] = useState({});

  const htmlId = "html-description";
  const cssId = "css-description";
  const javascriptId = "javascript-description";

  const handleClick = (id) => {
    setIsExpanded((prev) => {
      return {
        ...prev,
        [id]: !prev[id]
      }
    })
  }

  return (<>
    <div id={htmlId}>
      <div className={isExpanded[htmlId]?"open-arrow":"close-arrow"} onClick={(e) => handleClick(e.currentTarget.parentElement.id)}>HTML</div>
      <div style =  {{display : isExpanded[htmlId] ? "block" : "none"}}>The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.</div>
    </div>
    <div id={cssId}>
      <div className={isExpanded[cssId]?"open-arrow":"close-arrow"} onClick={(e) => handleClick(e.currentTarget.parentElement.id)}>CSS</div>
      <div style = {{display : isExpanded[cssId] ? "block" : "none"}}>Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language like HTML.</div>
    </div>
    <div id={javascriptId}>
      <div className={isExpanded[javascriptId]?"open-arrow":"close-arrow"} onClick={(e) => handleClick(e.currentTarget.parentElement.id)}>JavaScript</div>
      <div style =  {{display : isExpanded[javascriptId] ? "block" : "none"}}>JavaScript is a programming language that conforms to the ECMAScript specification.</div>
    </div>
  </>)
}
export default Accordian;
