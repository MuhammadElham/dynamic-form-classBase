export interface IGridConfig {
  processcode: string;
  flexobject: string;
  userid: string;
  attachmentrequired: boolean;
  deleterequired: boolean;
  addlinerequired: boolean;
  copylinerequired: boolean;
  rowscount: number;
  saverequired: boolean;
  recorddisplay: boolean;
  multiselectfieldid: string;
  linedetails: boolean;
  linedetailsformstxt: string;
  translationrequired: boolean;
  aftereditonload: boolean;
  requiredindocumentstatus: boolean;
}

export interface IGridHeader {
  flexobjectfields: string;
  flexobject: string;
  applicationcontroltype: string;
  applicationdatatype: string;
  fieldid: string;
  columnposition: number;
  inputlength: number;
  controlwidth: number;
  baseonsql: boolean;
  baseontable: boolean;
  fielddisplay: string;
  displaytexttable: string;
  fieldwhere: string;
  sql: string;
  helpwhere: string;
  label: string;
  helpobject: string;
  visible: boolean;
  enable: boolean;
  movable: boolean;
  ismandatory: boolean;
  isrichtextbox: number;
  flexgroupon: string;
  attachmentrequired: boolean;
  deleterequired: boolean;
  addlinerequired: boolean;
  copylinerequired: boolean;
  aftereditonload: boolean;
  flexobjectquery: string;
  processcode: string;
  controltype: string;
  iscustomizedlink: boolean;
  customizedlinkvalue: string;
  linedetailgroupboxno: string;
  linedetailfieldposition: number;
  translationrequired: boolean;
  dimensionfieldmap: string;
  dimensionrequired: boolean;
  langno: string;
  forimportrequired: boolean;
  requiredindocumentstatus: boolean;
}

