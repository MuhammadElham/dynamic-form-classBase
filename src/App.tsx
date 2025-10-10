import React from "react";
import { Component } from "react";
import HelpGrid from "@/component/Grid/HelpGrid/index.tsx";
import ScreenGrid from "@/component/Grid/ScreenGrid/index.tsx";
import DynamicForm from "@/component/DynamicForm/DynamicForm";

class App extends Component {
  render() {
    return (
      <div className="w-full h-screen bg-blue-50 p-12 flex flex-col gap-8">
        <div className="bg-white shadow-md rounded-md p-7">
          <DynamicForm/>
        </div>
        <div className="bg-white shadow-md rounded-md p-7">
          <HelpGrid />
        </div>
        <div className="bg-white shadow-md rounded-md p-7">
          <ScreenGrid />
        </div>
      </div>
    );
  }
}

export default App;
