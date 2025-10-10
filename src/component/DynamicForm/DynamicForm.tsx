import React, { Component } from "react";
import Input from "./Input/index";
import TextDisplay from "./TextDisplay/TextDisplay";

class DynamicForm extends Component {
  render() {
    return (
      <div>
        <Input fieldid="purchaseorderno" />
        <Input fieldid="purchasetype" />
        <TextDisplay text="GRBPSPOGRB09" />
        <Input fieldid="purchaseaccount" />
        <Input fieldid="invoiceaccount" />
        <Input fieldid="invoiceaddressid" />
        <TextDisplay text="GRBPSPOGRB10" />
        <Input fieldid="postingdate" />
        <Input fieldid="requireddate" />
        <Input fieldid="notes" />
        <TextDisplay text="GRBPSPOGRB02" />
        <Input fieldid="deliverytermno" />
        <Input fieldid="deliverymodeno" />
        <Input fieldid="contactno" />
        <Input fieldid="deliveryaddress" />
      </div>
    );
  }
}
export default DynamicForm;
