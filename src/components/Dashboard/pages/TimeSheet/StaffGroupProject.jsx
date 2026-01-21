import React, { useEffect, useState } from "react";
import axios from "axios";
import { Monitor, Smartphone, Code, Megaphone } from "lucide-react";
import Uidesign from '../../../../assets/images/icons/graphicsSoftware.gif';
import backend from '../../../../assets/images/icons/serverSecurity.gif';
import marketing from '../../../../assets/images/icons/globalmarketing.gif';
import mobile from '../../../../assets/images/icons/smartphone.gif';
import defaultAvatar from '../../../../assets/images/avatar.png';
import { ChartSpline, Pencil, Trash2 } from "lucide-react";

const ROLE_CONFIG = [
  { key: "ui", icon: <img src={Uidesign} size={20} />, staffRole: ["FrontendDeveloper"] },
  { key: "mobile", icon: <img src={mobile} size={26} />, staffRole: ["MobileDeveloper"] },
  { key: "backend", icon: <img src={backend} size={20} />, staffRole: ["BackendDeveloper"] },
  { key: "digital", icon: <img src={marketing} size={20} />, staffRole: ["DigitalMarketing"] },
];

const projectTypeColor = {
  ecommerce: "text-green-600",
  static: "text-blue-600",
  mobile: "text-purple-600",
  dynamic: "text-orange-600",
};

export default function ProjectStaffMapping() {
  const [staffUser, setStaffUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [expandedRole, setExpandedRole] = useState(null);

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [tempAssignedStaff, setTempAssignedStaff] = useState([]);
  const [groupedProjects, setGroupedProjects] = useState([]);

  const [editingProjectId, setEditingProjectId] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [testingLink, setTestingLink] = useState("");
  /* ---------------- Drag & Drop ---------------- */
  const onDragStart = (e, staff) => {
    e.dataTransfer.setData("staff", JSON.stringify(staff));
  };

  const onDrop = (e) => {
    e.preventDefault();
    const staff = JSON.parse(e.dataTransfer.getData("staff"));

    setTempAssignedStaff(prev => {
      if (prev.some(s => s._id === staff._id)) return prev;
      return [...prev, staff];
    });
  };

  const allowDrop = (e) => e.preventDefault();

  /* ---------------- Group Button ---------------- */
  const groupProject = async () => {
    if (tempAssignedStaff.length === 0) {
      alert("Select staff");
      return;
    }
    if (editMode && selectedStatus === "Testing" && !testingLink.trim()) {
      alert("Enter testing site link first");
      return;
    }

    try {
      if (editMode) {
        // 🔁 UPDATE EXISTING GROUP
        await axios.put(
          `${import.meta.env.VITE_BASE_URL}/api/projects/group-project/${editingProjectId}`,
          {
            staff: tempAssignedStaff.map(s => ({
              _id: s._id,
              name: s.name,
              staffRole: s.staffRole,
            })),
            status: selectedStatus,
            testingLink: selectedStatus === "Testing" ? testingLink : "",
          }
        );

        setGroupedProjects(prev =>
          prev.map(p =>
            p._id === editingProjectId
              ? { ...p, staff: tempAssignedStaff }
              : p
          )
        );



        // setEditingProjectId(null);
      } else {
        // ➕ CREATE NEW GROUP
        if (!selectedProjectId) {
          alert("Select a project");
          return;
        }
        const project = projects.find(p => p._id === selectedProjectId);

        const payload = {
          projectId: project._id,
          projectTitle: project.projectTitle,
          projectType: project.projectType,
          clientName: project.clientName,
          staff: tempAssignedStaff.map(s => ({
            _id: s._id,
            name: s.name,
            staffRole: s.staffRole,
          })),
        };

        const res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/api/projects/group-project`,
          payload
        );

        setGroupedProjects(prev => [...prev, res.data.data]);
      }

      setEditMode(false);
      setEditingProjectId(null);
      setTempAssignedStaff([]);
      setSelectedProjectId(null);
      setSelectedStatus("");
      setTestingLink("");
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  //  ----------------Grouped Project List------
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/api/projects/groupedprojects`)
      .then(res => setGroupedProjects(res.data))
      // console.log("grouped progect",res.data)
      .catch(err => {
        console.log("AXIOS ERROR 👉", err.response);
        console.log("STATUS 👉", err.response?.status);
        console.log("DATA 👉", err.response?.data);
      });
  }, [])

  /* ---------------- Load Staff ---------------- */
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/api/user/admin/users`, { withCredentials: true })
      .then(res => setStaffUsers(res.data))
      .catch(console.error);
  }, []);

  /* ---------------- Load Projects ---------------- */
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/api/timesheet/all?status=Approved`)
      .then(res => setProjects(res.data))
      .catch(console.error);
  }, []);

  // useEffect(() => {
  //   console.table(staffUser.map(u => ({ name: u.name, role: u.staffRole })));
  // }, [staffUser]);

  const getProjectCount = (staffId) =>
    groupedProjects.filter(g =>
      g._id !== editingProjectId &&
      g.staff.some(s => s?._id === staffId)
    ).length;

  const handleEditStatus = (project) => {

    setEditMode(true);
    setEditingProjectId(project._id);
    setSelectedProjectId(project.projectId);
    setTempAssignedStaff(project.staff || []);
    setSelectedStatus(project.status || "Initial");
    setTestingLink(project.testingLink || "");
  }

  // const handleUpdateStaff = async () => {
  //   try {
  //     await axios.put(
  //       `${import.meta.env.VITE_BASE_URL}/api/projects/groupedprojects/${editingProjectId}`,
  //       {
  //         staff: tempAssignedStaff.map(s => ({
  //           _id: s._id,
  //           name: s.name,
  //           staffRole: s.staffRole,
  //         })),
  //       }
  //     );

  //     setGroupedProjects(prev =>
  //       prev.map(g =>
  //         g._id === editingProjectId
  //           ? { ...g, staff: tempAssignedStaff }
  //           : g
  //       )
  //     );

  //     setEditingProjectId(null);
  //     setTempAssignedStaff([]);
  //   } catch (err) {
  //     console.error(err);
  //     alert("Failed to update staff");
  //   }
  // };


  const handleDeleteProject = async (project) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/api/projects/group-project/${project._id}`
      );

      setGroupedProjects(prev =>
        prev.filter(g => g._id !== project._id)
      );

    } catch (err) {
      console.error(err);
      alert("Failed to delete group");
    }
  };



  return (
    <>
      <div className="p-4 flex gap-4 h-[87vh] ">

        {/* 1️⃣ STAFF ICON BAR */}
        <div className="w-16 bg-black/40 text-white rounded-xl flex flex-col items-center py-4 gap-6">
          {ROLE_CONFIG.map(group => (
            <div key={group.key}>
              <div
                onClick={() =>
                  setExpandedRole(expandedRole === group.key ? null : group.key)
                }
                className="cursor-pointer"
              >
                {group.icon}
              </div>

              {expandedRole === group.key && (
                <div className=" max-h-[125px]">
                  <div className="mt-2 flex items-center flex-col gap-2
                scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                    {staffUser
                      .filter(
                        u =>
                          u.role === "Staff" &&
                          (
                            Array.isArray(u.staffRole)
                              ? u.staffRole.some(r => group.staffRole.includes(r))
                              : group.staffRole.includes(u.staffRole)
                          )
                      )
                      .map(u => (
                        <div key={u._id} className="relative group">

                          {/* STAFF AVATAR */}
                          <img
                            src={
                              u.image
                                ? `${import.meta.env.VITE_BASE_URL}${u.image}`
                                : defaultAvatar
                            }
                            draggable={getProjectCount(u._id) < 3}
                            onDragStart={e => onDragStart(e, u)}
                            className={`w-9 h-9 rounded-full transition ${getProjectCount(u._id) >= 3
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-grab hover:ring-2 hover:ring-white"
                              }`}
                          />

                          {/* 🔥 HOVER POPUP */}
                          <div className="
      absolute left-12 top-1/2 -translate-y-1/2
  hidden group-hover:block
  bg-black/90 text-white text-xs
  rounded-lg shadow-lg
  p-3 w-48 z-9999
      ">
                            <div className="font-semibold text-sm">{u.name}</div>

                            <div className="text-gray-300 mt-1">
                              Role:
                              <span className="text-white ml-1">
                                {u.staffRole}
                              </span>
                            </div>

                            <div className="text-gray-300 mt-1">
                              Current Projects:
                              <span
                                className={`ml-1 font-semibold ${getProjectCount(u._id) === 0
                                  ? "text-red-400"
                                  : "text-green-400"
                                  }`}
                              >
                                {getProjectCount(u._id)}
                              </span>
                            </div>
                          </div>

                        </div>
                      ))}

                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 2️⃣ PROJECT LIST */}
        <div className="w-64 bg-gray-900 text-gray-200 rounded-xl p-4">
          <h3 className="text-xs uppercase text-gray-400 mb-3">Projects</h3>

          {projects

            .filter(p =>
              p.status === "Approved" &&
              !groupedProjects.some(g => g.projectId === p._id)) // hide grouped
            .map(p => (
              <div
                key={p._id}
                onClick={() => !editMode && setSelectedProjectId(p._id)}
                className={`p-2 rounded mb-2 cursor-pointer ${selectedProjectId === p._id
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-700"
                  }`}
              >
                {p.projectTitle}
              </div>
            ))}
        </div>

        {/* ✅ RIGHT SIDE PANEL (FIXED) */}
        <div className="flex-1 flex flex-col gap-4">

          {/* 🔼 TOP HALF */}
          <div className="flex h-50 bg-black/40 p-4 gap-2 rounded-lg">

            <div
              className="relative w-[70%] flex-1 bg-gray-900 rounded-xl p-4"
              onDrop={onDrop}
              onDragOver={allowDrop}
            >
              <h3 className="font-semibold mb-2">Select project & drop staff here</h3>
              <div className="text-xs text-gray-400 mb-3">
                Status:
                <span className="ml-2 px-2 py-1 rounded bg-indigo-600 text-white">
                  {selectedStatus}
                </span>
              </div>
              <div className="flex gap-3 flex-wrap mb-4">
                {tempAssignedStaff.map(s => (
                  <div key={s._id} className="relative group">
                    {/* Avatar */}
                    <img
                      src={s.image ? `${import.meta.env.VITE_BASE_URL}${s.image}` : defaultAvatar}
                      alt={s.name}
                      className="w-10 h-10 rounded-full border-2 border-indigo-400 cursor-pointer"
                    />

                    {/* Hover popup */}
                    <div className="
        absolute -top-16 left-1/2 -translate-x-1/2
        hidden group-hover:block
        bg-gray-900 text-white text-xs rounded-lg shadow-lg
        p-2 w-40 z-50
      ">
                      <div className="font-semibold">{s.name}</div>
                      <div className="text-gray-300 text-xs mt-1">
                        Role: <span className="text-white">{s.staffRole}</span>
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() =>
                        setTempAssignedStaff(prev => prev.filter(u => u._id !== s._id))
                      }
                      className="
          absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full
          flex items-center justify-center opacity-0 group-hover:opacity-100
          transition
        "
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

            </div>

            {editMode && (
              <div className="w-[20%] bg-transparent rounded-xl p-1 flex flex-col gap-1">
                <h4 className="text-sm font-semibold text-gray-700">
                  Status update
                </h4>

                {["Initial", "Testing", "Review", "Completed"].map(status => (
                  <button
                    key={status}
                    onClick={() => {
                      // if (status === "Testing" && !testingLink.trim()) {
                      //   alert("Enter testing site link first");
                      //   return;
                      // }
                      setSelectedStatus(status);
                    }}
                    className={`p-1 rounded-full text-sm border transition ${selectedStatus === status
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                      }`}
                  >
                    {status}
                  </button>
                ))}

                {/* TESTING LINK (ONLY FOR TESTING) */}
                {selectedStatus === "Testing" && (
                  <input
                    type="url"
                    placeholder="Testing site link"
                    value={testingLink}
                    onChange={e => setTestingLink(e.target.value)}
                    className="mt-2 p-2 border rounded text-sm outline-none"
                  />
                )}
              </div>
            )}

            <div className="w-[30%] flex items-center justify-center rounded-xl">

              <button
                onClick={groupProject}
                className="relative px-8 py-8 bg-green-600 font-bold text-white rounded-full
              shadow-[0_0_15px_rgba(255,255,255,0.8)] hover:bg-green-700"
              >
                {editMode ? (
                  <>Update<br />Staff</>
                ) : (
                  <>Project<br />Group</>
                )}
              </button>
              {/* STAFF AVATARS */}
              {/* <div className="flex gap-3 flex-wrap mt-6">
      {tempAssignedStaff.map(staff => (
        <StaffAvatar key={staff._id} staff={staff} />
      ))}
    </div> */}
            </div>
          </div>

          {/* 🔽 BOTTOM HALF */}
          <div className="flex-1 bg-black/40 rounded-xl p-2 overflow-y-auto">
            <h3 className="font-semibold mb-1">Grouped Projects</h3>

            {groupedProjects.length === 0 && (
              <p className="text-gray-400 text-sm">
                No projects grouped yet
              </p>
            )}
            <div className="flex flex-col gap-2">
              {groupedProjects.map((g, i) => (
                <div
                  key={i}
                  className="border p-2 bg-gray-200 text-black shadow rounded-lg
                 flex justify-between items-start"
                >
                  {/* LEFT: Project Details */}
                  <div>
                    <strong>
                      {g.projectTitle || "Untitled"}{" "}
                      <span
                        className={`font-bold ${projectTypeColor[g.projectType] || "text-gray-500"
                          }`}
                      >
                        ({g.projectType})
                      </span>
                    </strong>

                    <div className="mt-1 text-sm">
                      <span className="font-bold">Staff:</span>{" "}
                      {g.staff?.map(s => s?.name).join(", ")}
                    </div>
                  </div>

                  {/* RIGHT: Action Icons */}
                  <div className="flex flex-row gap-2 mt-3 ml-4">
                    <ChartSpline className="text-blue-800 p-1 hover:bg-gray-300 rounded cursor-pointer"
                      onClick={() => {
                        setStatusProject(g);
                        setSelectedStatus(g.status || "");
                        setTestingLink(g.testingLink || "");
                        setShowStatusModal(true);
                      }} />
                    <Pencil
                      className=" p-1 text-green-800 hover:bg-gray-300 rounded cursor-pointer"
                      onClick={() => handleEditStatus(g)}
                      title="Edit Status"
                    />
                    <Trash2
                      className=" p-1 text-red-800 hover:bg-gray-300 rounded cursor-pointer"
                      onClick={() => handleDeleteProject(g)}
                      title="Delete Project"
                    />
                  </div>
                </div>
              ))}
            </div>


          </div>

        </div>
      </div >

    </>
  );
}
