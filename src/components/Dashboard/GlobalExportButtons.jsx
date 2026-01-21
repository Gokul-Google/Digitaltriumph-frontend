import React,{useState, useMemo} from "react";
import { exportRouter } from "./Exports/exportRouter";
import { LucideSquareDashedKanban } from "lucide-react";


export default function GlobalExportButtons({ pageType, data, disabled }) {
  const [selectedType, setSelectedType] = useState("");
  // Memoize excelData so it updates whenever `data` changes
  // const excelData = useMemo(() => {
  //   if (!data) return [];
  //   return [
  //     { "Company Name": data.header.companyName, "Address": data.header.address },
  //     { "Client Name": data.client.name, "Email": data.client.email },
  //     { "Project Title": data.project.title, "Status": data.project.status },
  //     {}, // blank row before table
  //     ...(data.table || []), // ensure table exists
  //   ];
  // }, [data]);

   const handleExport = (type) => {
  if (disabled) {
    alert("Please select a client before downloading the timesheet");
    return;
  }

    // if (!data || !data.table || data.table.length === 0) {
    //   alert("No data available to export!");
    //   return;
    // }

    if (
  !data ||
  !data.sheets ||
  data.sheets.length === 0 ||
  data.sheets.every(s => !s.table || s.table.length === 0)
) {
  alert("No data available to export!");
  return;
}


    //console.log("Exporting data:", data);
    exportRouter({ pageType, format: selectedType, data: data, type });
  };

  const fileTypes = ["excel", "pdf", "word", "ppt", "txt"];

  return (
    <div className="flex gap-2 items-center mt-6">
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className="px-4 py-1 rounded-xl bg-white text-black"
      >
        <option value="">File Type</option>
        {fileTypes.map((type) => (
          <option key={type} value={type}>
            {type.toUpperCase()}
          </option>
        ))}
      </select>

      <button
      title={disabled ? "Fill required details to enable download" : "Download PDF"}
        onClick={handleExport}
        className="px-4 py-1 rounded-xl bg-green-600 text-white"
      >
        DOWNLOAD
      </button>
    </div>
  );
}
