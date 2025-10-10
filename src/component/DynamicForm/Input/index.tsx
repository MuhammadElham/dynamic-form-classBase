import React, { Component } from "react";
import { Search } from "lucide-react";

interface InputProps {
  fieldid: string;
}

class Input extends Component<InputProps> {
  render() {
    const { fieldid } = this.props;
    return (
      <div>
        <h1>{fieldid}</h1>
      </div>
    );
  }
}
export default Input;
