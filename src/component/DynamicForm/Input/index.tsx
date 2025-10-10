import React, { Component } from "react";
import { Search } from "lucide-react";
import { connect } from "react-redux";
import type { IInputConfig } from "@/types/Iconfig";

interface InputProps {
  fieldid: string;
  fieldConfig: IInputConfig[];
}

class Input extends Component<InputProps> {
  render() {
    const { fieldid, fieldConfig } = this.props;

    const field: IInputConfig = fieldConfig?.find((f) => f.fieldid === fieldid);

    if (!field) {
      console.log("FieldId not found in config");
      return null;
    }

    const { label, defaultvalue, controlwidth, disable, inputlength, controltype, displayhelpobject } = field;

    type commonProps = {
      id: string;
      name: string;
      defaultValue: string;
      disabled: boolean;
      className: string;
      style: { width: number };
      readOnly: boolean;
    };

    const commonProps: commonProps = {
      id: fieldid,
      name: fieldid,
      defaultValue: defaultvalue,
      disabled: disable === 1,
      className: "border border-gray-500 px-2 py-1 text-sm rounded-sm",
      style: { width: controlwidth > 160 ? controlwidth : 160 },
      readOnly: displayhelpobject ? true : false,
    };

    const renderField = {
      TXT: <input type="text" maxLength={inputlength} {...commonProps} />,
      DTE: <input type="date" {...commonProps} />,
      NUM: <input type="number" max={inputlength} {...commonProps} />,
    };

    return (
      <div className="flex items-start gap-3 mb-4">
        <label htmlFor={fieldid} className="text-sm min-w-[140px]">
          {label}
        </label>
        <div className="flex items-center gap-2">
          {inputlength > 250 && controltype === "TXT" ? (
            <textarea {...commonProps} style={{ width: controlwidth > 160 ? controlwidth : 160, height: "150px" }} />
          ) : (
            renderField[controltype]
          )}
          {displayhelpobject && (
            <button className="p-1 border rounded hover:bg-gray-100 cursor-pointer">
              <Search size={16} />
            </button>
          )}
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state: any) => ({
  fieldConfig: state.webConfig.fieldConfig,
});
export default connect(mapStateToProps)(Input);
