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
    return <h2 className="text-lg font-bold mb-4">{translation ? translation.translation : text}</h2>;
  }
}
const mapStateToProps = (state: any) => ({
  fieldControl: state.webConfig.fieldControl,
});
export default connect(mapStateToProps)(TextDisplay);
