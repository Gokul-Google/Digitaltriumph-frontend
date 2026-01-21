// import {
//   timesheetExportExcel,
//   timesheetExportPdf,
//   timesheetExportWord,
//   timesheetExportTxt,
//   timesheetExportPpt,
// } from "./timesheetExportUtils"; // ✅ correct path
import { timesheetExport } from "./timesheetExportUtils";

export const exportRouter = ({ pageType, format, data }) => {
  if (!data || !data.sheets) {
    alert("No data available to export!");
    return;
  }

  switch (pageType) {
    case "timesheet":
      return timesheetExport(format, data);

    case "userlist":
      return userExport(format, data);

    case "clientlist":
      return clientExport(format, data);

    default:
      console.warn("Unknown export page:", pageType);
  }
};
