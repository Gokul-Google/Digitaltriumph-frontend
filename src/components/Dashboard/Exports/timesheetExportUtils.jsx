import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import PptxGenJS from "pptxgenjs";
import { saveAs } from "file-saver";

/* =====================
   STYLES
===================== */
const headerCellStyle = {
  font: { bold: true, color: { rgb: "FFFFFF" } },
  fill: { fgColor: { rgb: "1E293B" } },
  alignment: { horizontal: "center", vertical: "center" },
  border: {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  },
};

const bodyStyle = {
  border: {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  },
};

/* =====================
   DISPATCHER
===================== */
export const timesheetExport = (format, data) => {
  if (format === "excel") return timesheetExportExcel(data);
  if (format === "pdf") return timesheetExportPdf(data);
  if (format === "word") return timesheetExportWord(data);
  if (format === "txt") return timesheetExportTxt(data);
  if (format === "ppt") return timesheetExportPpt(data);

  alert("Unsupported export format");
};

/* =====================
   EXCEL EXPORT
===================== */
export const timesheetExportExcel = (data) => {

  if (
    !data ||
    !Array.isArray(data.sheets) ||
    data.sheets.length === 0 ||
    data.sheets.every(s => !Array.isArray(s.table) || s.table.length === 0)
  ) {
    alert("No data available to export!");
    return;
  }
 const firstSheet = data.sheets[0];
 //const clientName = firstSheet.client?.name || "Client";
 const projectTitle = firstSheet.project?.title || "Project";

 const fileName = `${projectTitle}.xlsx`.replace(/\s+/g, "_");

  const wb = XLSX.utils.book_new();

  data.sheets.forEach((sheet, index) => {
    const ws = XLSX.utils.aoa_to_sheet([]);

    /* Header */
    // XLSX.utils.sheet_add_aoa(
    //   ws,
    //   [
    //     ["Company Name", "Address", "Client Name", "Email", "Project Title", "Project Type", "Status"],
    //     [
    //       data.header?.companyName || "",
    //       data.header?.address || "",
    //       sheet.client?.name || "",
    //       sheet.client?.email || "",
    //       sheet.project?.title || "",
    //       sheet.project?.type || "",
    //       sheet.project?.status || "",
    //     ],
    //   ],
    //   { origin: "B3" }
    // );

    ["B3", "C3", "D3", "E3", "F3", "G3"].forEach(c => {
      if (ws[c]) ws[c].s = { font: { bold: true } };
    });

    /* Table Schema */
    const columns = Array.isArray(sheet.columns) ? sheet.columns : [];
    const tableSchema = [
      { label: "S.No", key: "sno" },
      ...columns,
    ];

    /* Table Header */
    XLSX.utils.sheet_add_aoa(
      ws,
      [tableSchema.map(c => c.label)],
      { origin: "B6" }
    );

    tableSchema.forEach((_, i) => {
      const cell = XLSX.utils.encode_cell({ r: 5, c: i + 1 });
      if (ws[cell]) ws[cell].s = headerCellStyle;
    });

    /* Table Body */
    const tableBody = sheet.table.map(row =>
      tableSchema.map(col => row[col.key] ?? "")
    );

    XLSX.utils.sheet_add_aoa(ws, tableBody, { origin: "B7" });

    tableBody.forEach((row, rIdx) => {
      row.forEach((_, cIdx) => {
        const cell = XLSX.utils.encode_cell({
          r: 6 + rIdx,
          c: cIdx + 1,
        });
        if (ws[cell]) ws[cell].s = bodyStyle;
      });
    });

    /* Totals Row */
    const totalsRow = tableSchema.map(col => {
      if (col.key === "sno") return "Totals:";
      if (sheet.table.every(r => !isNaN(Number(r[col.key])))) {
        return sheet.table.reduce(
          (sum, r) => sum + Number(r[col.key] || 0),
          0
        );
      }
      return "";
    });

    XLSX.utils.sheet_add_aoa(
      ws,
      [totalsRow],
      { origin: `B${7 + tableBody.length}` }
    );

    totalsRow.forEach((_, i) => {
      const cell = XLSX.utils.encode_cell({
        r: 6 + tableBody.length,
        c: i + 1,
      });
      if (ws[cell]) ws[cell].s = { font: { bold: true } };
    });

    const sheetName = (sheet.title || `Sheet ${index + 1}`)
      .substring(0, 31)
      .replace(/[:\\/?*\[\]]/g, "_");

    XLSX.utils.book_append_sheet(wb, ws, sheetName);
  });

  XLSX.writeFile(wb, fileName);
};

/* =====================
       PDF EXPORT 
===================== */
export const timesheetExportPdf = (
  data
) => {

  if (
    !data ||
    !Array.isArray(data.sheets) ||
    data.sheets.length === 0 ||
    data.sheets.every(s => !Array.isArray(s.table) || s.table.length === 0)
  ) {
    alert("No data available to export!");
    return;
  }
 const firstSheet = data.sheets[0];
 //const clientName = firstSheet.client?.name || "Client";
 const projectTitle = firstSheet.project?.title || "Project";

 const fileName = `${projectTitle}.pdf`.replace(/\s+/g, "_");
  const doc = new jsPDF("p", "mm", "a4");

  data.sheets.forEach((sheet, sheetIndex) => {
    if (sheetIndex > 0) doc.addPage();
    let y = 15;

    /*===================
    company Details left
    ====================== */
    // doc.setFontSize(10);
    // doc.setFont("helvetica", "bold");
    // doc.text("Company Name :", 10, y);
    // doc.setFont("helvetica", "normal");
    // doc.text(data.header?.companyName || "", 45, y);

    // y += 8;
    //  doc.setFont("helvetica", "bold");
    // doc.text("Mobile :" , 10, y);
    //  doc.setFont("helvetica", "normal");
    //  doc.text(data.header?.phone || "", 45, y);
    // y += 8;
    //  doc.setFont("helvetica", "bold");
    // doc.text("Gmail  : ", 10, y);
    //  doc.setFont("helvetica", "normal");
    //  doc.text(data.header?.email || "", 45, y);
    // y += 8;
    //  doc.setFont("helvetica", "bold");
    // doc.text("Website: ", 10, y);
    //  doc.setFont("helvetica", "normal");
    //   doc.text(data.header?.website || "", 45, y);
      
    // y += 8;
    // doc.setFont("helvetica", "bold");
    // doc.text("Address :", 10, y);
    // doc.setFont("helvetica", "normal");
    // doc.text(data.header?.address || "", 45, y, { maxWidth: 70 });


     /* =========================
       CLIENT DETAILS (RIGHT)
    ========================== */
//     let rightY = 15;
//     const rightX = 120;

//     doc.setFont("helvetica", "bold");
//     doc.text("Client Name :", rightX, rightY);
//     doc.setFont("helvetica", "normal");
//     doc.text(sheet.client?.name || "", rightX + 35, rightY);

//     rightY += 8;
// doc.setFont("helvetica", "bold");
//     doc.text("Client Phone :", rightX, rightY);
//     doc.setFont("helvetica", "normal");
//     doc.text(sheet.client?.phone || "", rightX + 35, rightY);

//      rightY += 8;
// doc.setFont("helvetica", "bold");
//     doc.text("Client Mail :", rightX, rightY);
//     doc.setFont("helvetica", "normal");
//     doc.text(sheet.client?.email || "", rightX + 35, rightY);

//      rightY += 8;
// doc.setFont("helvetica", "bold");
//     doc.text("Total Work Time:", rightX, rightY);
//     doc.setFont("helvetica", "normal");
//     doc.text(sheet.totals?.totalTime || "", rightX + 35, rightY);

//     rightY += 8;
// doc.setFont("helvetica", "bold");
//     doc.text("Project Type :", rightX, rightY);
//     doc.setFont("helvetica", "normal");
//     doc.text(sheet.project?.type || "", rightX + 35, rightY);


      /* =========================
       INVOICE TITLE
    ========================== */
   // y = Math.max(y, rightY) + 10;
    const sheetTitle =
  typeof sheet.title === "string" && sheet.title.trim()
    ? sheet.title
    : `Sheet ${sheetIndex + 1}`;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(
      ` ${sheetTitle} invoice`,
      105,
      y,
      { align: "center" }
    );

    y += 10;


     /* =========================
       PROJECT SUMMARY
    ========================== */
   // autoTable(doc, {
     // startY: y,
      // head: [[
      //   "Status",
      //   "Client Name",
      //   "Project Title",
      //   "Project Type",
      //   "Project Description"
      // ]],
      // body: [[
      //   sheet.project?.status || "",
      //   sheet.client?.name || "",
      //   sheet.project?.title || "",
      //   sheet.project?.projectType || "",
      //   sheet.project?.description || ""
      // ]],
      // theme: "grid",
      // styles: { fontSize: 9 },
      // headStyles: {
      //   fillColor: [30, 41, 59],
      //   textColor: 255,
      //   halign: "center"
      // }
    //});

    /* =========================
       TIMESHEET TABLE
    ========================== */

    const columns = Array.isArray(sheet.columns) ? sheet.columns :[];
    
    const timeSchema = [
      {label: "S.No", key:"__sno"},
      ...columns.filter(c=> c.key)
    ];
   // const tableStartY = doc.lastAutoTable.finalY + 5;
 const tableStartY = y;
    const tableHead = timeSchema.map(c => c.label);

    const tableBody = sheet.table.map((row, rowIndex) => 
      timeSchema.map(col => {
        if(col.key === "__sno") return rowIndex + 1;
        return row[col.key] ?? "";
      })
    );
const totalsRow = timeSchema.map(col => {
  if (col.key === "__sno") return "Totals";

  const values = sheet.table
    .map(r => Number(r[col.key]))
    .filter(v => !isNaN(v));

  return values.length ? values.reduce((a, b) => a + b, 0) : "";
});
    // const totalApp = sheet.table.reduce((s, r) => s + Number(r.appHrs || 0), 0);
    // const totalAdmin = sheet.table.reduce((s, r) => s + Number(r.adminHrs || 0), 0);

    // tableBody.push([
    //   "",
    //   "TOTAL",
    //   totalApp,
    //   totalAdmin,
    //   ""
    // ]);

tableBody.push(totalsRow);


    autoTable(doc, {
       startY: tableStartY,
      head: [tableHead],
      body: tableBody,
      theme: "grid",
      styles: { fontSize: 9 },
      headStyles: {
        fillColor: [30, 41, 59],
        textColor: 255,
        fontStyle: "bold",
        halign: "center"
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 15 },
        2: { halign: "center" },
        3: { halign: "center" }
      },
     //  tableWidth: 'auto',
      didParseCell: (hook) => {
       if (hook.section === "body" && hook.column.index === 1) {
    hook.cell.styles.fontStyle = "bold";
    hook.cell.styles.textColor = [30, 64, 175]; // blue-700
  }
   // Totals row
  if (hook.row.index === tableBody.length - 1) {
    hook.cell.styles.fontStyle = "bold";
  }
      }
    });
  });

  doc.save(fileName);
};



/* =====================
   Word EXPORT (stub)
===================== */
export const timesheetExportWord = (
  data,
  fileName = "Timesheet.word"
) => {
  console.warn("Word export not implemented yet");
};

/* =====================
   Txt EXPORT (stub)
===================== */
export const timesheetExportTxt = (
  data,
  fileName = "Timesheet.txt"
) => {
  console.warn("Txt export not implemented yet");
};
/* =====================
   PPt EXPORT (stub)
===================== */
export const timesheetExportPpt = (
  data,
  fileName = "Timesheet.ppt"
) => {
  console.warn("PPT export not implemented yet");
};