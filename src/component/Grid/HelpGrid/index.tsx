import { Component } from "react";
import { AgGridReact } from "ag-grid-react";
import type { IGridConfig, IGridHeader } from "@/component/Grid/IGrid";

// Props interface
interface HelpGridProps {
  gridConfig: IGridConfig;
  gridHeaders: IGridHeader[];
}
// State interface
interface HelpGridState {
  rowData: any[];
}

class HelpGrid extends Component<HelpGridProps, HelpGridState> {
  // setting initial state
  constructor(props: HelpGridProps) {
    super(props);
  }

  render() {
    return (
      <>
        <AgGridReact  />
      </>
    );
  }
}
export default HelpGrid;
