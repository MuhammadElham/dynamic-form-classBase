import React from "react";
import { Component } from "react";
import HelpGrid from "./component/Grid/HelpGrid/index.tsx";

class App extends Component {
  render() {
    return (
      <div className="w-full h-full bg-blue-50 p-12">
        <div className="bg-white shadow-md rounded-md p-7">
          <HelpGrid />
        </div>
      </div>
    );
  }
}

export default App;
