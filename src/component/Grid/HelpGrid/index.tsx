import { Component } from "react";
import { AgGridReact } from "ag-grid-react";
import type { IGridConfig, IGridHeader } from "@/component/Grid/IGrid";
import { connect } from "react-redux";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

// Props interface
interface HelpGridProps {
  gridConfig: IGridConfig;
  gridHeaders: IGridHeader[];
}
// State interface
interface HelpGridState {
  rowData: any[];
  columnDefs: any[];
  rowSelection: { mode: string };
}

class HelpGrid extends Component<HelpGridProps, HelpGridState> {
  constructor(props: HelpGridProps) {
    super(props);

    // initialize state
    this.state = {
      rowData: [],
      columnDefs: [],
      rowSelection: { mode: "multiRow" },
    };
  }

  // LifeCycle
  componentDidMount(): void {
    this.generateGridData();
  }
  componentDidUpdate(prevProps: HelpGridProps): void {
    if (prevProps.gridHeaders !== this.props.gridHeaders || prevProps.gridConfig !== this.props.gridConfig) this.generateGridData();
  }

  // Function
  generateGridData(): void {
    // row
    const { gridHeaders } = this.props;

    if (!gridHeaders.length) {
      console.log("No Grid Header Found!");
      return;
    }

    const rowData = Array.from({ length: 10 }, (_, rowIndex) => {
      const row: Record<string, string> = {};
      gridHeaders.forEach((header, colIndex) => {
        row[header.fieldid] = `Row${rowIndex + 1}-Col${colIndex + 1}`;
      });
      return row;
    });

    // column
    const columnDefs = gridHeaders.map((header) => ({
      headerName: header.label || header.fieldid,
      field: header.fieldid,
      filter: true,
      floatingFilter: true,
      sortable: true,
      resizable: true,
      editable: true,
    }));
    this.setState({ rowData, columnDefs });
  }

  render() {
    const { rowData, columnDefs, rowSelection } = this.state;
    return (
      <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 15]}
          rowSelection={rowSelection}
        />
      </div>
    );
  }
}

// Connect redux to classComponent
const mapStateToProps = (state: any) => ({
  gridConfig: state.webConfig.gridConfig,
  gridHeaders: state.webConfig.gridHeaders,
});

export default connect(mapStateToProps)(HelpGrid);
