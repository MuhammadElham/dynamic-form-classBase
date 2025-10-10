import React, { Component } from "react";
import { connect } from "react-redux";
import type { IInputControl } from "@/types/Icontroltranslation";

interface ITranslationProps {
  text: string;
  fieldControl: IInputControl[];
}

class TextDisplay extends Component<ITranslationProps> {
  render() {
    const { text, fieldControl } = this.props;
    const translation = fieldControl.find((val) => val.controlkey === text);
    return (
      <div>
        <h1>{translation ? translation.translation : text}</h1>
      </div>
    );
  }
}
const mapStateToProps = (state: any) => ({
  fieldControl: state.webConfig.fieldControl,
});
export default connect(mapStateToProps)(TextDisplay);
