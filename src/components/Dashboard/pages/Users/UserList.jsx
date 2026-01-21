import axios from "axios";
import { useEffect, useState } from "react";
import { SquarePen, Trash2, Eye } from "lucide-react";
import { NavLink } from "react-router-dom";
import Register from "../../../auth/Register";
import defaultAvatar from '../../../../assets/images/avatar.png';
import admin from '../../../../assets/images/icons/admin.gif';


const UserList = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [activeTab, setActiveTab] = useState("staff");
  const [users, setUsers] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const staffUsers = users.filter(
    (u) => u.role !== "Client"
  );

  const clientUsers = users.filter(
    (u) => u.role === "Client"
  );


  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await axios.delete(
      `${import.meta.env.VITE_BASE_URL}/api/user/admin/users/${id}`,
      { withCredentials: true }
    );

    setUsers(users.filter(u => u._id !== id));
  };


  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/user/admin/users`,
        { withCredentials: true }
      );
      setUsers(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Please login again");
      } else if (err.response?.status === 403) {
        alert("Admin access only");
      } else {
        alert("Failed to load users");
      }
    }
  };

  const [activeFilter, setActiveFilter] = useState(null);
  const [filtersStaff, setFiltersStaff] = useState({
    empId: "",
    name: "",
    email: "",
    phone: "",
    role: "",
  });

  const [filtersClient, setFiltersClient] = useState({
    clientId: "",
    name: "",
    email: "",
    phone: "",
    projectName: "",
    projectCat: "",
  });
  const safeText = (val) =>
    val !== undefined && val !== null ? val.toString().toLowerCase() : "";
  const filteredStaff = staffUsers
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter((user) => {
      const name = safeText(user.name);
      const empId = safeText(user.empId);
      const email = safeText(user.email);
      const phone = safeText(user.phone);
      const role = safeText(user.role);

      const fName = safeText(filtersStaff.name);
      const fEmpId = safeText(filtersStaff.empId);
      const fEmail = safeText(filtersStaff.email);
      const fPhone = safeText(filtersStaff.phone);
      const fRole = safeText(filtersStaff.role);

      return (
        name.includes(fName) &&
        empId.includes(fEmpId) &&
        email.includes(fEmail) &&
        phone.includes(fPhone) &&
        role.includes(fRole)
      );
    });


  const filteredClient = clientUsers.
    slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter((user) => {
      const name = safeText(user.name);
      const clientId = safeText(user.clientId);      // Staff only
      const email = safeText(user.email);
      const phone = safeText(user.phone);
      const projectCat = safeText(user.projectCat);
      const projectName = safeText(user.projectName);

      const fName = safeText(filtersClient.name);
      const fClientId = safeText(filtersClient.clientId);
      const fEmail = safeText(filtersClient.email);
      const fPhone = safeText(filtersClient.phone);
      const fProjectCat = safeText(filtersClient.projectCat);
      const fProjectName = safeText(filtersClient.projectName);
      return (

        name.includes(fName) &&
        clientId.includes(fClientId) &&
        email.includes(fEmail) &&
        phone.includes(fPhone) &&
        projectName.includes(fProjectName) &&
        projectCat.includes(fProjectCat)
      );
    });



  const activeUser =
    activeTab === "staff" ? filteredStaff : filteredClient;
  const totalPages = Math.ceil(activeUser.length / usersPerPage);

  const indexofLastUser = currentPage * usersPerPage;
  const indexofFirstUser = indexofLastUser - usersPerPage;
  const currentUsers = activeUser.slice(indexofFirstUser, indexofLastUser);

  useEffect(() => {
    setCurrentPage(1);
    setActiveFilter(null);
  }, [activeTab]);

  return (
    <div className="p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-text ">All Users</h1>
        <div className="flex gap-3 mb-4">
          <button
            type="button"
            onClick={() => setActiveTab("staff")}
            className={`px-4 py-2 rounded-lg  ${activeTab === "staff"
              ? "bg-gradient-to-t from-purple-800 to-purple-400 text-white shadow-md"
              : "bg-bg shadow-md font-semibold dark:bg-bg"
              }`}
          >
            Staff List
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("client")}
            className={`px-4 py-2 rounded-lg ${activeTab === "client"
              ? "bg-gradient-to-t from-purple-800 to-purple-400 text-white shadow-md"
              : "bg-bg shadow-md font-semibold dark:bg-bg"
              }`}
          >
            Client List
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowPreview(true)} // toggle modal
          className="py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 
          to-purple-600 text-white font-medium hover:shadow-lg transition"
        >
          + Add User
        </button>
      </div>

      <div className="
  overflow-x-auto
  bg-bg 
  text-text 
  rounded-xl shadow-lg
  flex flex-col
  h-[calc(100vh-200px)]
">
        {activeTab === "staff" && (
          <>
            <table className="w-full shadow-lg bg-gray-100 flex-grow">
              <thead className="bg-gray-800 text-slate-200">
                <tr>
                  <th className="p-3 text-left font-semibold text-slate-100 dark:text-slate-200">Avatar</th>
                  {["empId", "name ", "email", "phone", "role"].map((field) => (

                    <th
                      key={field}
                      onClick={() =>
                        setActiveFilter(activeFilter === field ? null : field)
                      }
                      className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200 cursor-pointer 
        select-none"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold capitalize">
                          {field === "empId" ? "Emp ID" : field}
                        </span>
                        {activeFilter === field && (
                          <input
                            type="text"
                            placeholder={`Search ${field}`}
                            value={filtersStaff[field]}
                            onChange={(e) =>
                              setFiltersStaff({ ...filtersStaff, [field]: e.target.value })
                            }
                            className="mt-2 px-2 py-1 border rounded-md text-sm w-[70%]"
                            autoFocus
                          />
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200">Edit</th>
                </tr>
              </thead>
              <tbody className="flex-grow">
                {currentUsers.map((staff) => (
                  <tr key={staff._id} className="border-t border-slate-200 dark:border-slate-700">

                    <td className="p-3 text-slate-800 dark:text-slate-200">
                      <img
                        src={staff.image ? `${import.meta.env.VITE_BASE_URL}${staff.image}` : defaultAvatar}
                        alt="avatar"
                        className="w-10 h-10 rounded-full"
                      />
                    </td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{staff.empId}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{staff.name}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{staff.email}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{staff.phone}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">

                      <span
                        className={`px-3 py-1 rounded-full text-xs ${staff.role === "Admin"
                          ? "bg-green-700 text-white dark:bg-green-900 dark:text-green-200"
                          : "bg-indigo-500 text-indigo-200 dark:bg-indigo-900 dark:text-indigo-200"
                          }`}
                      >
                        {staff.role}
                      </span>{staff.role === "Admin" && (
                        <img
                          src={admin}
                          alt="Admin"
                          className="w-5 h-5 inline ml-1"
                        />
                      )}
                    </td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">
                      <div className="flex space-x-2">
                        <NavLink to={`/dashboard/editProfile/${staff._id}`}>
                          <SquarePen className="w-5 h-5 text-blue-500 cursor-pointer" />
                        </NavLink>
                        {staff.role !== "Admin" && (
                          <Trash2
                            onClick={() => handleDelete(staff._id)}
                            className="w-5 h-5 text-red-500 cursor-pointer"
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

              {/* Pagination always at bottom */}
              <tfoot>
                <tr>
                  <td colSpan="7">
                    <div className="flex justify-center gap-2 mt-4 mb-2 border-t pt-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i}
                          className={`px-3 py-1 rounded ${currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-500 text-white dark:bg-slate-700 dark:text-white"
                            }`}
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </>
        )}

        {activeTab === "client" && (
          <>
            <table className="w-full shadow-lg bg-gray-100 flex-grow">
              <thead className="bg-gray-800 text-center">
                <tr>
                  <th className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200">Avatar</th>
                  {["ClientId", "name ", "email", "phone", "Project categories", "Project Title"].map((field) => (
                    <th
                      key={field}
                      onClick={() =>
                        setActiveFilter(activeFilter === field ? null : field)
                      }
                      className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200 cursor-pointer 
        select-none"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold capitalize">
                          {field}
                        </span>
                        {activeFilter === field && (
                          <input
                            type="text"
                            placeholder={`Search ${field}`}
                            value={filtersClient[field]}
                            onChange={(e) =>
                              setFiltersClient({ ...filtersClient, [field]: e.target.value })
                            }
                            className="mt-2 px-2 py-1 border rounded-md text-sm w-[70%]"
                            autoFocus
                          />
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200">View More</th>
                </tr>
              </thead>
              <tbody className="flex-grow">
                {currentUsers.map((client) => (
                  <tr key={client._id} className="border-t border-slate-200 dark:border-slate-700">

                    <td className="p-3 text-slate-800 dark:text-slate-200">
                      <img
                        src={client.image ? `${import.meta.env.VITE_BASE_URL}${client.image}` : defaultAvatar}
                        alt="avatar"
                        className="w-10 h-10 rounded-full"
                      />
                    </td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.clientId}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.name}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.email}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.phone}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.projectCat}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{client.projectName}</td>

                    <td className="p-2 border-b border-slate-200 dark:border-slate-700 items-center text-center">

                      <div className="flex flex-row gap-2">
                        <NavLink to={`/dashboard/editProfile/${client._id}`}>
                          <SquarePen className="w-5 h-5 text-blue-500 cursor-pointer" />
                        </NavLink>
                        <Eye
                          className="w-5 h-5 text-indigo-500 cursor-pointer"
                          onClick={() => {
                            setSelectedClient(client);
                            setShowDetails(true);
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

              {/* Pagination always at bottom */}
              <tfoot>
                <tr>
                  <td colSpan="8">
                    <div className="flex justify-center gap-2 mt-4 mb-2 border-t pt-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i}
                          className={`px-3 py-1 rounded ${currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-500 text-white dark:bg-slate-700 dark:text-white"
                            }`}
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </>
        )}
      </div>

      {showDetails && selectedClient && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white w-full max-w-6xl h-[90vh] rounded-xl overflow-y-auto p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                Client & Project Details
              </h2>
              <button
                onClick={() => setShowDetails(false)}
                className="text-red-400 hover:text-red-500"
              >
                ✕ Close
              </button>
            </div>

            <ClientDetailsView data={selectedClient} />
          </div>
        </div>
      )}


      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl h-[90vh]
                    rounded-xl overflow-y-auto shadow-lg p-6">
            {/* Header */}
            <div className="flex relative items-center mb-4">
              <h2 className="mx-auto text-2xl md:text-3xl text-center text-yellow-500 font-semibold mb-2">
                Register User
              </h2>
              <button
                onClick={() => setShowPreview(false)}
                className="absolute text-red-500 hover:text-red-600 right-0 font-semibold"
              >
                ✕ Close
              </button>
            </div>
            <Register />
          </div>
        </div>
      )}

    </div>
  );
};

export default UserList;
