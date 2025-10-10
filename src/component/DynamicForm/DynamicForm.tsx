import React, { Component } from "react";
import Input from "./Input/index";
import TextDisplay from "./TextDisplay/TextDisplay";

class DynamicForm extends Component {
  render() {
    return (
      <div>
        <Input fieldid="purchaseorderno" />
        <TextDisplay text="GRBPSPOGRB09"/>
      </div>
    );
  }
}
export default DynamicForm;
