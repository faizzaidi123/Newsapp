import React from "react";
import ReactDom from "react-dom/client";
//import App from "./ClassComponents/App";
import App from "./FunctonalComponents/App"

const root = ReactDom.createRoot(document.getElementById("root"))

root.render(
    <>
    <App/>
    </>
)