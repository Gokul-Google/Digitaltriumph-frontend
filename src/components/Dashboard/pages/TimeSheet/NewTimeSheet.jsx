import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash2, Copy } from 'lucide-react';
import GlobalExportButtons from '../../GlobalExportButtons.jsx';


const NewTimeSheet = () => {

  //const [modules, setModules] = useState([]);
  const [sheets, setSheets] = useState({});
  const [activeSheet, setActiveSheet] = useState("");
  const [proposalType, setProposalType] = useState("default");
  const [showModulePopup, setShowModulePopup] = useState(false);
  const [editId, setEditId] = useState(null);
  const [timeSheet, setTimeSheet] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [filteredTimeSheets, setFilteredTimeSheets] = useState([]);
  const [templateMode, setTemplateMode] = useState(false);
  const [columns, setColumns] = useState([
    { key: "module", label: "Module" },
    { key: "appHrs", label: "App Hrs" },
    { key: "adminHrs", label: "Admin Hrs" },
    { key: "notes", label: "Notes" },
  ]);

  const currentSheet = activeSheet ? sheets[activeSheet] : null;

  const [formDetails, setFormDetails] = useState({
    clientId: "",
    projectId: "",
    workDate: "",
    name: "",
    phone: "",
    email: "",
    projectTitle: "",
    totalHours: "",
    totalDays: "",
    notes: "",
    task: "",
    projectType: "",
    workLink: "",
    status: "In Progress",
    progress: 0,
  })


  const isNumericColumn = (sheet, key) =>
    sheet.rows.some(
      r => r[key] !== "" && !isNaN(Number(r[key]))
    );

  const getColumnTotal = (sheet, key) =>
    sheet.rows.reduce(
      (sum, row) => sum + Number(row[key] || 0),
      0
    );

  const HOURS_PER_DAY = 8;

  const finalTotals = useMemo(() => {
    let totalHours = 0;

    Object.values(sheets).forEach(sheet => {
      sheet.columns
        .forEach(col => {

          if (isNumericColumn(sheet, col.key)) {
            totalHours += getColumnTotal(sheet, col.key);
          }
        });
    });

    return {
      totalHours,
      totalDays: (totalHours / HOURS_PER_DAY).toFixed(2),
    };
  }, [sheets]);

  const { totalHours, totalDays } = finalTotals;



  const clients = useMemo(
    () => users.filter(u => u.clientId),
    [users]
  );


  const selectedClient = useMemo(
    () => clients.find(c => c.clientId === formDetails.clientId),
    [clients, formDetails.clientId]
  );

  const exportPayload = useMemo(() => ({
    header: {
      companyName: "Digital Triumph",
      address: "Anna Nagar, Chennai",
      phone: "+91 81224 80510",
      email: "contact@digitaltriumph.in",
      website: "digitaltriumph.in",
    },
    sheets: Object.values(sheets).map(sheet => {

      const table = sheet.rows.map((row, i) => {

        return {
          sno: i + 1,
          module: row.module || "",
          ...row,
          notes: row.notes || "",
        };
      });

      const totalHours = sheet.columns.reduce((sum, col) => {
        const columnTotal = sheet.rows.reduce((rowSum, row) => {
          const value = row[col.key];
          return rowSum + (!isNaN(Number(value)) && value !== "" ? Number(value) : 0);
        }, 0);

        return sum + columnTotal;
      }, 0);


      return {
        title: sheet.title,
        columns: sheet.columns,
        client: {
          name: selectedClient?.name || "",
          phone: selectedClient?.phone || selectedClient?.mobile || "",
          email: selectedClient?.email || "",
        },

        project: {
          projectId: formDetails.projectId || "", 
          title: formDetails.projectTitle || "",
          status: formDetails.status || "",
          type: formDetails.projectType || "",   // ✅ IMPORTANT
        },

        table,

        totals: {
          totalHours,
          totalDays: (totalHours / 8).toFixed(2),
          totalTime: `${totalHours} Hrs / ${totalDays} Days`,
        },
      };
    }),
  }), [sheets, selectedClient, formDetails]);


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/user/admin/users`,
          { withCredentials: true }
        );

        setUsers(res.data);
        //console.log("USERS 👉", res.data);
      } catch (err) {
        console.error("Failed to load users", err);
      }
    };

    fetchUsers();
  }, []);

  const deleteColumn = (colKey) => {
    if (!window.confirm("Delete this column?")) return;

    setSheets(prev => {
      const sheet = prev[activeSheet];

      return {
        ...prev,
        [activeSheet]: {
          ...sheet,
          columns: sheet.columns,
          rows: sheet.rows.map(row => {
            const newRow = { ...row };
            delete newRow[colKey]; // 🔥 remove cell data
            return newRow;
          }),
        },
      };
    });
  };

  const formatDateForInput = (date) =>
    date ? new Date(date).toISOString().split("T")[0] : "";

  const deleteRow = (rowIndex) => {
    if (!window.confirm("Delete this row?")) return;

    setSheets(prev => ({
      ...prev,
      [activeSheet]: {
        ...prev[activeSheet],
        rows: prev[activeSheet].rows.filter((_, i) => i !== rowIndex),
      },
    }));
  };


  useEffect(() => {
    const fetchTimeSheet = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/timesheet/all`,
          { withCredentials: true }
        );
        setTimeSheet(res.data);
      } catch (error) {
        console.error("Failed to load timesheets", error);
      }
    }
    fetchTimeSheet();
  }, []);


  const handleSubmit = async () => {
    try {
      const payload = {
        clientId: formDetails.clientId,
        clientName: selectedClient?.name,
        projectTitle: formDetails?.projectTitle,
        projectType: formDetails.projectType,
        proposalType,
        workDate: formDetails.workDate,
        task: formDetails.task,

        sheets,
        //modules,
        totalHours,
        totalDays,

        ...(editId && { status: formDetails.status }), // ✅ Only on edit
      };

      if (editId) {
        await axios.put(
          `${import.meta.env.VITE_BASE_URL}/api/timesheet/${editId}`,
          payload,
          { withCredentials: true }
        );
        alert("Timesheet updated successfully");
      } else {
        await axios.post(
          `${import.meta.env.VITE_BASE_URL}/api/timesheet/add`,
          payload,
          { withCredentials: true }
        );
        alert("Timesheet submitted successfully");
      }

      setEditId(null);
      // setModules([]);
      setFormDetails({
        clientId: "",
        projectId: "",
        workDate: "",
        startTime: "",
        endTime: "",
        projectTitle: "",
        totalHours: "",
        totalDays: "",
        notes: "",
        task: "",
        projectType: "",
        sheets: "",
        workLink: "",
        status: "In Progress",
        progress: 0,
      });

      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/timesheet/all`,
        { withCredentials: true }
      );
      setTimeSheet(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to submit timesheet");
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this timesheet?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/timesheet/${id}`,
        { withCredentials: true }
      );
      setTimeSheet(prev => prev.filter(ts => ts._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete timesheet");
    }
  };

  const deleteSheet = (sheetId) => {
    if (Object.keys(sheets).length === 1) {
      alert("At least one sheet is required");
      return;
    }

    if (!window.confirm(`Delete sheet "${sheets[sheetId].title}"?`)) return;

    setSheets(prev => {
      const updated = { ...prev };
      delete updated[sheetId];

      // Switch active sheet if needed
      if (sheetId === activeSheet) {
        const nextSheet = Object.keys(updated)[0];
        setActiveSheet(nextSheet);
      }

      return updated;
    });
  };

useEffect(() => {
  if (!formDetails.clientId || formDetails.projectTitle) return;

  const client = users.find(
    u => u.clientId === formDetails.clientId
  );

  if (client?.projectName) {
    setFormDetails(prev => ({
      ...prev,
      projectTitle: client.projectName
    }));
  }
}, [formDetails.clientId, users]);

  // const projects = useMemo(() => {
  //   return users.filter(
  //     u => u.role === "Client" && u.clientId === formDetails.clientId
  //   );
  // }, [users, formDetails.clientId]);

  const addColumn = () => {
    const label = prompt("Column Name?");
    if (!label) return;
    //   const isHour = window.confirm("Is this an hour-base column?");

    const key = `col_${Date.now()}`;

    setSheets(prev => ({
      ...prev,
      [activeSheet]: {
        ...prev[activeSheet],
        columns: [
          ...prev[activeSheet].columns,
          { key, label },
        ],
        rows: prev[activeSheet].rows.map(r => ({
          ...r,
          [key]: "",
        })),
      },
    }));
  };

  const addRow = () => {
    if (!currentSheet) return;

    const emptyRow = {};
    currentSheet.columns.forEach(c => {
      emptyRow[c.key] = "";
    });

    setSheets(prev => ({
      ...prev,
      [activeSheet]: {
        ...prev[activeSheet],
        rows: [...prev[activeSheet].rows, emptyRow],
      },
    }));
  };




  const updateCell = (rowIndex, key, value) => {
    setSheets(prev => ({
      ...prev,
      [activeSheet]: {
        ...prev[activeSheet],
        rows: prev[activeSheet].rows.map((r, i) =>
          i === rowIndex ? { ...r, [key]: value } : r
        ),
      },
    }));
  };


  /* ---------------- HANDLERS ---------------- */

  const handleChange = e => {
    const { name, value } = e.target;
    if (name === "clientId") {
      const selected = users.find(u => u.clientId === value);
      setFormDetails(prev => ({
        ...prev,
        clientId: value,
        projectTitle: selected?.projectTitle || "",
      }));
      if (!templateMode && !editId) {
        setSheets({});
        setActiveSheet("");
      }
    } else if (name === "projectType") {
      setFormDetails(prev => ({
        ...prev,
        projectType: value
      }));

      // ✅ Reset sheets when changing project type
    if (!templateMode && !editId) {
        setSheets({});
        setActiveSheet("");
      }
      setShowModulePopup(!!value); // optional: open module popup
    }
    else {
      setFormDetails(prev => ({
        ...prev,
        [name]: value,
      }));
    }

  };


  useEffect(() => {
    const lower = searchTerm.toLowerCase();

    setFilteredTimeSheets(
      timeSheet.filter(ts =>
        ts.projectTitle?.toLowerCase().includes(lower) ||
        ts.projectType?.toLowerCase().includes(lower) ||
        ts.clientName?.toLowerCase().includes(lower) ||
        ts.status?.toLowerCase().includes(lower) ||
        ts.task?.toLowerCase().includes(lower)
      )
    );
  }, [searchTerm, timeSheet]);

  const handleEdit = (sheet) => {
    setTemplateMode(false);
    setEditId(sheet._id);
   // const client = users.find(u => u.clientId === sheet.clientId);
    setSheets({});
    setActiveSheet("");
    setFormDetails({
      clientId: sheet.clientId,
      projectId: sheet.projectId,
      projectTitle: sheet.projectTitle || selectedClient?.projectTitle || "",
      projectType: sheet.projectType,
      task: sheet.task,
      workDate: formatDateForInput(sheet.workDate),
      status: sheet.status || "Pending",
      progress: sheet.progress || 0,
    });
    // ✅ SAFE LOAD
    setSheets(sheet.sheets && Object.keys(sheet.sheets).length
      ? sheet.sheets
      : {}
    );

    const firstSheet = sheet.sheets
      ? Object.keys(sheet.sheets)[0]
      : "";

    setActiveSheet(firstSheet || "");
    setProposalType(sheet.proposalType || "default");
    setShowModulePopup(true);
    //console.log("EDIT SHEETS 👉", sheet.sheets);
  };


  const addSheet = () => {
    const name = prompt("Enter Sheet Name");
    if (!name) return;

    const id = `sheet_${Date.now()}`;

    setSheets(prev => ({
      ...prev,
      [id]: {
        title: name,
        columns: [
          { key: "module", label: "Module" },
          { key: "appHrs", label: "App Hrs" },
          { key: "adminHrs", label: "Admin Hrs" },
          { key: "notes", label: "Notes" },
        ],
        rows: [],
      },
    }));

    setActiveSheet(id);
  };

  const useAsTemplate = (oldSheet) => {
    //  CLEAR EDIT MODE
    setEditId(null);
    setTemplateMode(true);
    //  DEEP CLONE sheets (VERY IMPORTANT)
    const clonedSheets = JSON.parse(
      JSON.stringify(oldSheet.sheets || {})
    );

    // //  Reset row values if needed (optional)
    // Object.values(clonedSheets).forEach(sheet => {
    //   sheet.rows = sheet.rows.map(row => ({
    //     ...row,
    //     notes: "",
    //   }));
    // });

    // 🧾 Load into form as NEW timesheet
    setSheets(clonedSheets);

    const firstSheet = Object.keys(clonedSheets)[0] || "";
    setActiveSheet(firstSheet);

    setFormDetails(prev => ({
      ...prev,
      clientId: "",                 // 🆕 new client
      projectTitle: "",
      projectType: oldSheet.projectType,
      task: "",
      workDate: "",
      status: "In Progress",
    }));

    setShowModulePopup(true);
  };

const handleFormCancel = () => {
  // Exit all modes
  setEditId(null);
  setTemplateMode(false);

  // Clear form
  setFormDetails({
    clientId: "",
    projectId: "",
    workDate: "",
    name: "",
    phone: "",
    email: "",
    projectTitle: "",
    totalHours: "",
    totalDays: "",
    notes: "",
    task: "",
    projectType: "",
    workLink: "",
    status: "In Progress",
    progress: 0,
  });

  // Clear sheets
  setSheets({});
  setActiveSheet("");

  // Close popup if open
  setShowModulePopup(false);
};

const canExport =
  !!formDetails.clientId &&
  !!formDetails.projectTitle &&
  Object.keys(sheets).length > 0;

const handlePasteRow = (e) =>{
  e.preventDefault();
  if(!currentSheet) return;

  const text = e.clipboardData.getData("text/plain");

  //split lines(Excel / multiline / bullets)
  const lines = text 
  .split(/\r?\n/)
  .map(line =>
    line
    .replace(/^(\d+\.|\-|\*)\s*/, "") // remove 1. - *
        .trim()
  )
  .filter(Boolean);
  if(!lines.length) return;
  const newRows = lines.map(line =>
  {
    const row = {};
    currentSheet.columns.forEach(col => {
      if(col.key === "module")
      {
        row[col.key] = line;
      }else{
        row[col.key] = "";
      }
    });
    return row;
  }
  );
  setSheets(prev =>({
    ...prev, 
    [activeSheet]:{
      ...prev[activeSheet],
      rows: [...prev[activeSheet].rows, ...newRows],
    },
  }));
};



  return (
    <div className='p-3'>
      <div className="grid grid-cols-1 lg:grid-cols-3  gap-6">
        {/* Left Side field */}
        <div className="lg:col-span-2 shadow-md  p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Client New Timesheet</h2>
{templateMode && (
  <div className="mt-1 mb-4">
    <span className="text-yellow-400 text-sm font-medium">
      Using existing timesheet as template
    </span>
  </div>
)}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Client */}
            <select
              name="clientId"
              value={formDetails.clientId}
              onChange={handleChange}
              className="w-full shadow-md text-black px-4 py-3 rounded-lg"
            >
              <option className='bg-slate-900 text-white' value="">Select Client</option>

              {clients.map(c => (
                <option className='bg-slate-900 text-white' key={c._id} value={c.clientId}>
                  {c.name}
                </option>
              ))}
            </select>
            {/* Project */}


            <select
              name="projectTitle"
              value={formDetails.projectTitle || ""}
              onChange={handleChange}
              disabled
              className="w-full shadow-md text-black px-4 py-3 rounded-lg"
            >
              {/* <option className="bg-slate-900 text-white" value="">Select Project</option> */}
              <option value="">{formDetails.projectTitle || "No project"}</option>

              {/* {projects.map(p => (
    <option
      className="bg-slate-900 text-white"
      key={p._id}
      value={p.projectName}
    >
      {p.projectName}
    </option>
  ))} */}
            </select>







            {/* Date */}
            <input
              type="date"
              name="workDate"
              disabled={!!editId}
              value={formDetails.workDate || ""}
              onChange={handleChange}
              className={`peer w-full px-4 py-3 rounded-lg outline-none shadow-md
    ${editId ? " cursor-not-allowed" : ""}
    `}
            />

            {/* Time */}
            {/* <input
          type="time"
          name="startTime"
          onChange={(e) => {
            handleChange(e);
            setFormDetails(f => ({
              ...f,
              totalHours: calculateHours(e.target.value, f.endTime),
            }));
          }}
          className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
        /> */}

            {/* <input
          type="time"
          name="endTime"
          onChange={(e) => {
            handleChange(e);
            setFormDetails(f => ({
              ...f,
              totalHours: calculateHours(f.startTime, e.target.value),
            }));
          }}
          className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
        /> */}

            {/* Hours */}
            {/* <input
          type="text"
          value={formDetails.totalHours}
          readOnly
          className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
          placeholder="Total Hours"
        /> */}

            {/* Task */}
            <textarea
              name="task"
              value={formDetails.task || ""}
              placeholder="Task Description"
              onChange={handleChange}
              className="peer w-full text-black px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
            />

            {/* Work Link */}
            {/* <input
          type="url"
          name="workLink"
          placeholder="Project Work Link"
          onChange={handleChange}
          className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
        /> */}


            {/* Status */}
            {/* <select
          name="projectStatus"
          onChange={handleChange}
          className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
        >
          <option className="bg-slate-900 text-white" value="ProjectProposal">Project Proposal</option>
          <option className="bg-slate-900 text-white" value="In-Progress">In Progress</option>
          <option className="bg-slate-900 text-white" value="Completed">Completed</option>
        </select> */}

            {/* Progress */}
            {/* <input
          type="number"
          name="progress"
          min="0"
          max="100"
          onChange={handleChange}
         className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
          placeholder="Progress %"
        /> */}

            {/* Project Type */}

            <select
              name="projectType"
              value={formDetails.projectType}
              onChange={(e) => {
                const type = e.target.value;
                setFormDetails({ ...formDetails, projectType: type });
                if (type) setShowModulePopup(true);
                // setModules(PROJECT_TEMPLATES[type] || []);
              }}
              className="peer w-full text-black shadow-md px-4 py-3 rounded-lg"
            >
              <option className="text-white bg-slate-900" value="">Select Project Type</option>
              <option className="text-white bg-slate-900" value="ecommerce">E-Commerce</option>
              <option className="text-white bg-slate-900" value="static">Static Website</option>
              <option className="text-white bg-slate-900" value="admin">Admin Dashboard</option>
            </select>

            {editId && (
              <>
                <div>
                  {/* <label className="block text-sm font-medium mb-1">
      Project Status
    </label> */}
                  <select
                    value={formDetails.status}
                    onChange={(e) =>
                      setFormDetails({ ...formDetails, status: e.target.value })
                    }
                    className="peer w-full bg-black/40 text-white px-4 py-3 rounded-lg outline-none shadow-lg
               appearance-none cursor-pointer"
                  >
                    <option className="text-white bg-slate-900" value="Pending">Pending</option>
                    <option className="text-white bg-slate-900" value="Approved">Approved</option>
                    <option className="text-white bg-slate-900" value="Rejected">Rejected</option>
                  </select>
                </div>
              </>

            )}
            {/* <button
  onClick={addSheet}
  className="px-4 py-1 bg-green-600 rounded text-white"
>
  + Add Sheet
</button> */}

            {showModulePopup && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
                <div className="bg-slate-900 w-full max-w-5xl rounded-xl p-6 relative max-h-[90vh] flex flex-col">

                  {/* Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-white">
                      Project Modules - {formDetails.projectType.toUpperCase()}
                    </h3>
                    <button
                      onClick={() => setShowModulePopup(false)}
                      className="text-red-400 hover:text-red-600 text-xl"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex items-center justify-between mb-2 gap-3">
                    {/* Proposal Type */}
                    {/* <select
        value={proposalType}
        onChange={(e) => setProposalType(e.target.value)}
        className="mb-4 bg-black/40 text-white px-4 py-2 rounded"
      >
        <option className="text-white bg-slate-900" value="default">Default Proposal</option>
        <option className="text-white bg-slate-900" value="premium">Premium Proposal</option>
        <option className="text-white bg-slate-900" value="custom">Custom</option>
      </select> */}

                    <button
                      onClick={addSheet}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white whitespace-nowrap"
                    >
                      + Add Sheet
                    </button></div>
                  {/* Excel Table */}
                  <div className="overflow-x-auto">
                    <div className="flex gap-2 mb-4 overflow-x-auto">
                      {Object.entries(sheets).map(([key, sheet]) => {
                        const isActive = activeSheet === key;

                        return (
                          <div
                            key={key}
                            onClick={() => setActiveSheet(key)}
                            className={`group flex items-center gap-2 px-4 py-1 rounded cursor-pointer text-sm font-semibold
          ${isActive
                                ? "bg-indigo-600 text-white"
                                : "bg-slate-700 text-slate-300"}
        `}
                          >
                            {/* Sheet Title */}
                            <span className="whitespace-nowrap">{sheet.title}</span>

                            {/* Delete Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); // ⛔ prevent tab switch
                                deleteSheet(key);
                              }}
                              className="text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                              title="Delete sheet"
                            >
                              ✕
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {currentSheet && (
                      <>
                      <div
      onPaste={handlePasteRow}
      tabIndex={0}
      className="
        mb-3 p-3 rounded-lg
        border-2 border-dashed border-indigo-400
        bg-indigo-900/30
        text-indigo-200 text-sm
        focus:outline-none focus:ring-2 focus:ring-indigo-500
      "
    >
       Paste module list here (Ctrl + V) — rows will be created automatically
    </div>
    
                      <div className="overflow-x-auto overflow-y-auto max-h-[420px]">
                        <table className="w-full border border-slate-600 text-white">
                          <thead>
                            <tr>
                              {currentSheet.columns.map((c, i) => (
                                <th key={c.key} className="border sticky bg-slate-800 group px-2">
                                  <div className="flex items-center gap-1">
                                    <input
                                      value={c.label}
                                      onChange={e => {
                                        const label = e.target.value;
                                        setSheets(prev => ({
                                          ...prev,
                                          [activeSheet]: {
                                            ...prev[activeSheet],
                                            columns: prev[activeSheet].columns.map((col, idx) =>
                                              idx === i ? { ...col, label } : col
                                            ),
                                          },
                                        }));
                                      }}
                                      className="bg-transparent text-center w-full font-semibold"
                                    />
                                    {/* ❌ DELETE COLUMN */}
                                    {/* DELETE COLUMN */}
                                    <button
                                      onClick={() => deleteColumn(c.key)}
                                      disabled={formDetails.status === "Approved"}
                                      className="
    opacity-0
    group-hover:opacity-100
    transition-opacity
    duration-200
    text-red-500
    hover:text-red-700
    font-bold
    px-1
  "
                                      title="Delete column"
                                    >
                                      ✕
                                    </button>

                                  </div>
                                </th>
                              ))}
                              <th>
                                <button onClick={addColumn} className="text-green-400">+</button>
                              </th>

                            </tr>
                          </thead>

                          <tbody>
                            {currentSheet.rows.map((row, i) => (
                              <tr key={i}>
                                {currentSheet.columns.map(col => (
                                  <td key={col.key} className="border px-2">
                                    <input
                                      // type={col.key.includes("Hrs") ? "number": "text"}
                                      value={row[col.key]}
                                      onChange={e => updateCell(i, col.key, e.target.value)}
                                      className="bg-transparent w-full"
                                    />
                                  </td>
                                ))}
                                <td className="border px-2 text-center">
                                  <button
                                    onClick={() => deleteRow(i)}
                                    className="text-red-500 hover:text-red-700 font-bold"
                                    title="Delete row"
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot className="sticky bottom-0 bg-slate-800 text-white z-10">
                            <tr className="">
                              {currentSheet.columns.map((col, index) => {
                                // First column → label
                                if (index === 0) {
                                  return (
                                    <td key={col.key} className="border px-2 py-2">
                                      Total / Days
                                    </td>
                                  );
                                }

                                // Delete rumeric column dynamically 
                                const isNumeric = currentSheet.rows.some(
                                  r => !isNaN(Number(r[col.key])) && r[col.key] !== ""
                                );

                                // Numeric columns → total + days
                                if (isNumeric) {
                                  const total = getColumnTotal(currentSheet, col.key);
                                  //const days = getColumnDays(currentSheet, col.key);

                                  return (
                                    <td
                                      key={col.key}
                                      className="border px-2 py-2 text-center leading-tight"
                                    >
                                      <div>{total} hrs</div>
                                      {/* <div className="text-xs text-slate-300">
              {days} days
            </div> */}
                                    </td>
                                  );
                                }

                                // Other columns
                                return (
                                  <td key={col.key} className="border px-2 py-2"></td>
                                );
                              })}
                            </tr>
                          </tfoot>




                        </table>
                      </div>
                      </>
                    )}
                    <button
                      onClick={addRow}
                      className="mt-3 px-3 py-1 bg-blue-600 rounded text-white"
                    >
                      + Add Row
                    </button>

                    <div className="flex gap-4 mt-4">
                      <div className="flex-1 bg-slate-800 text-white p-3 rounded-lg text-center">
                        <p className="text-lg font-bold">Grand Total </p>
                        <p className="text-sm font-semibold">Hours & Days</p>
                      </div>
                      <div className="flex-1 bg-slate-800 text-white p-3 rounded-lg text-center">
                        <p className="text-sm font-semibold">Total Hours</p>
                        <p className="text-lg font-bold">{totalHours}</p>
                      </div>
                      <div className="flex-1 bg-slate-800 text-white p-3 rounded-lg text-center">
                        <p className="text-sm font-semibold">Total Days</p>
                        <p className="text-lg font-bold">{totalDays}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex justify-end gap-3">
                    <button
                      onClick={() => setShowModulePopup(false)}
                      className="px-4 py-2 bg-gray-600 rounded text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setShowModulePopup(false)}
                      className="px-4 py-2 bg-green-600 rounded text-white"
                    >
                      Save & Close
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
          <div className="flex gap-3">
 <button
    onClick={handleFormCancel}
    className="mt-6 px-6 py-2 bg-gray-600 rounded-lg text-white"
  >
    Cancel
  </button>
            <button
              onClick={handleSubmit}
              className="mt-6 px-6 py-2 bg-indigo-600 rounded-lg text-white">
              {editId ? "Update" : "Submit"}
            </button>

            {/* <button
  onClick={() => setLocked(!locked)}
  className={`mt-6 px-6 py-2 rounded-lg text-white ${
    locked ? "bg-red-600" : "bg-yellow-500"
  } text-white`}
>
  {locked ? "Unlock Proposal" : "Lock Proposal"}
</button> */}
            <GlobalExportButtons
              pageType="timesheet"
              data={exportPayload}
              disabled={!canExport}
            />
          </div>
        </div>

        {/* Right Side field */}
        <div className=" h-[82vh] p-4 rounded-xl shadow flex flex-col">
          <div className="flex flex-col  sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
            <h3 className="text-lg font-semibold mb-1">
              Recent TimeSheet
            </h3>
            <input type="search" placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full mb-1 px-4 py-1 rounded-lg border  dark:border-slate-700 
          dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"/></div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-slate-600">
            {filteredTimeSheets.map((sheet) => (
              <div key={sheet._id}
                className="flex rounded-xl gap-1 p-4 shadow-md "
              >
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <span className="px-3 py-1 bg-[#d7fe33] font-semibold text-[12px] rounded-md">
                      {sheet.projectType}
                    </span>

                    <h3 className="text-[17px] font-semibold leading-snug mt-2">
                      {sheet.projectTitle}
                    </h3>
                    <p className="text-sm mt-1">
                      {sheet.task}
                    </p>

                    {/* <div className="text-xs text-slate-400 mt-2">
        App Hrs: {sheet.totalAppHrs} | Admin Hrs: {sheet.totalAdminHrs}
      </div> */}
                    <div
                      className={`text-xs font-semibold mt-2
    ${sheet.status === "Approved"
                          ? "text-green-600"
                          : sheet.status === "Rejected"
                            ? "text-red-600"
                            : "text-blue-600"
                        }
  `}
                    >
                      Status: {sheet.status || "In Progress"}
                    </div>
                  </div>

                </div>
                <div className="flex flex-col gap-4">
                  <Pencil
                    onClick={() => handleEdit(sheet)}
                    className="w-5 h-5 text-green-500 hover:text-green-600 cursor-pointer" />

                  <Trash2
                    onClick={() => handleDelete(sheet._id)}
                    className="w-5 h-5 text-red-500 hover:text-red-600 cursor-pointer" />
                  <Copy
                    onClick={() => useAsTemplate(sheet)}
                    className="text-yellow-400 hover:text-yellow-500 text-xs font-semibold"
                  />

                </div>
              </div>
            ))

            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTimeSheet
