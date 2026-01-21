// import React, { useEffect, useState, useRef } from "react";
// import { Eye } from 'lucide-react';
// import { useSearchParams } from "react-router-dom";

// const Message = () => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showPreview, setShowPreview] = useState(false);
//   const [selectedMessage, setSelectedMessage] = useState(null);

//   const [searchParams] = useSearchParams();
//   const highlightId = searchParams.get("highlight");

//   const rowRefs = useRef({});

//   useEffect(() => {
//     const loadMessages = async () => {
//       try {
//         const res = await fetch(
//           `${import.meta.env.VITE_BASE_URL}/api/contact-messages`
//         );

//         // if (!res.ok) throw new Error("Failed to fetch");

//         const data = await res.json();
//         const withRead = data.map(msg => ({ ...msg, read: msg.read ?? false }))
//         setMessages(withRead);
//         localStorage.setItem("unreadMessages", JSON.stringify(withRead.filter(m => !m.read)));
//         window.dispatchEvent(new Event("message-updated"));
//       } catch (err) {
//         console.error("Failed to fetch messages:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadMessages();
//   }, []);



//   useEffect(() => {
//     document.body.style.overflow = showPreview ? "hidden" : "auto";
//     return () => (document.body.style.overflow = "auto");
//   }, [showPreview]);

//   if (loading)
//     return (
//       <p className="p-6 text-slate-800 dark:text-white">
//         Loading messages...
//       </p>
//     );

//   const [activeFilter, setActiveFilter] = useState(null);
//   const [filterMessage, setFilterMessage] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     service: "",
//     message: "",
//     date: "",
//   });
//   const [currentPage, setCurrentPage] = useState(1);


//   const safeText = (val = "") => val.toString().toLowerCase();
//   const messageList = messages.filter(u => u.role === "Message");
//   const filterMessaage = messageList
//     .slice()
//     .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//     .filter((msg) => {
//       const name = safeText(msg.name);
//       const email = safeText(msg.email);
//       const phone = safeText(msg.phone);
//       const service = safeText(msg.service);
//       const message = safeText(msg.message);
//       const date = safeText(msg.createdAt);

//       const fname = safeText(filterMessage.name);
//       const femail = safeText(filterMessage.email);
//       const fphone = safeText(filterMessage.phone);
//       const fservice = safeText(filterMessage.service);
//       const fmessage = safeText(filterMessage.message);
//       const fdate = safeText(filterMessage.date);

//       return (name.includes(fname) &&
//         email.includes(femail) &&
//         phone.includes(fphone) &&
//         service.includes(fservice) &&
//         message.includes(fmessage) &&
//         date.includes(fdate)
//       );
//     });
//   const totalPages = Math.ceil(filterMessaage.length / 10);

//   const startIndex = (currentPage - 1) * 10;

//   const paginatedMessages = filterMessaage.slice(startIndex, startIndex + 10);
//   useEffect(() => {
//     setCurrentPage(1);
//     setActiveFilter(null);
//   }, []);


// }
// return (
//   <div className="p-6">
//     {/* Header */}
//     <div className="flex items-center justify-between mb-4">
//       <h1 className="text-2xl font-bold ">
//         Messages
//       </h1>
//     </div>

//     {/* Table wrapper */}
//     <div className='overflow-x-auto bg-white dark:bg-slate-900
// text-slate-800 dark:text-slate-200 rounded-xl flex flex-col h-[calc(100vh-200px)]'>
//       <table className="w-full shadow-lg bg-gray-100 table-auto">
//         <thead className="bg-gray-800 text-center">
//           <tr>
//             {[
//               "Name",
//               "Email",
//               "Phone",
//               "Service",
//               // "Plan",
//               "Message",
//               "Date",
//               "View",
//             ].map(head => (
//               <th
//                 key={head}
//                 onClick={() => {
//                   setActiveFilter(activeFilter === "head" ? null : field)
//                 }}
//                 className="p-3 text-left font-semibold text-slate-200 
//                   dark:text-slate-200 cursor-pointer 
//         select-none"
//               >
//                 {head}
//               </th>
//             ))}
//           </tr>
//         </thead>

//         <tbody className="text-left">
//           {Array.isArray(messages) && messages.length === 0 ? (
//             <tr>
//               <td colSpan="7" className="p-4 text-center text-slate-500">
//                 No messages found
//               </td>
//             </tr>
//           ) : (
//             Array.isArray(messages) && paginatedMessages.map(msg => (
//               <tr
//                 ref={el => (rowRefs.current[msg._id] = el)}
//                 key={msg._id}
//                 className={`transition-colors duration-500
//     ${msg._id === highlightId
//                     ? "bg-yellow-100 dark:bg-yellow-900/30 animate-pulse"
//                     : ""
//                   }
//   `}
//               >
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700">
//                   {msg.name || "-"}
//                 </td>
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700 break-words max-w-xs">
//                   {msg.email || "-"}
//                 </td>
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700">
//                   {msg.phone || "-"}
//                 </td>
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700 break-words max-w-xs">
//                   {msg.service || "-"}
//                 </td>
//                 {/* <td className="p-2 border-b border-slate-200 dark:border-slate-700">
//                     {msg.plan_name || "-"}
//                   </td> */}
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700 break-words max-w-xs">
//                   {msg.message
//                     ? msg.message.length > 30
//                       ? msg.message.slice(0, 30) + "..."
//                       : msg.message
//                     : "-"}
//                 </td>
//                 <td className="p-2  border-b border-slate-200 dark:border-slate-700">
//                   {msg.createdAt
//                     ? new Date(msg.createdAt).toLocaleString()
//                     : "-"}
//                 </td>
//                 <td className="p-2 border-b border-slate-200 dark:border-slate-700 text-center relative">
//                   {/* New badge */}
//                   {!msg.read && (
//                     <span className="absolute right-12 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
//                       N
//                     </span>
//                   )}

//                   {/* Eye button */}
//                   <button
//                     onClick={() => {
//                       setSelectedMessage(msg);
//                       setShowPreview(true);
//                       setMessages(prev =>
//                         prev.map(m => (m._id === msg._id ? { ...m, read: true } : m))
//                       );
//                     }}
//                     className="relative"
//                   >
//                     <Eye className="w-5 h-5 text-blue-500 hover:text-blue-700 cursor-pointer" />
//                   </button>
//                 </td>

//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//     {showPreview && selectedMessage && (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <div className="bg-white dark:bg-slate-900 p-6 rounded-lg max-w-lg w-full">
//           <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-white">
//             Message Details
//           </h2>

//           <p className="text-sm text-slate-500 mb-2">
//             <strong>Name:</strong> {selectedMessage.name || "-"}
//           </p>
//           <p className="text-sm text-slate-500 mb-2">
//             <strong>Email:</strong> {selectedMessage.email || "-"}
//           </p>
//           <p className="text-sm text-slate-500 mb-2">
//             <strong>Phone:</strong> {selectedMessage.phone || "-"}
//           </p>
//           <p className="text-sm text-slate-500 mb-2">
//             <strong>Service:</strong> {selectedMessage.service || "-"}
//           </p>
//           <p className="text-sm text-slate-500 mb-4 break-words">
//             <strong>Message:</strong> {selectedMessage.message || "-"}
//           </p>

//           <button
//             onClick={() => {
//               setShowPreview(false);
//               setSelectedMessage(null);
//             }}
//             className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     )}

//   </div>

// );
// };

// export default Message;


import React, { useEffect, useState, useRef } from "react";
import { Eye } from "lucide-react";
import { useSearchParams } from "react-router-dom";

const Message = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [activeHighlight, setActiveHighlight] = useState(null);
  const columns = [
    { label: "Name", field: "name" },
    { label: "Email", field: "email" },
    { label: "Phone", field: "phone" },
    { label: "Service", field: "service" },
    { label: "Message", field: "message" },
    { label: "Date", field: "date" },
  ];


  const [activeFilter, setActiveFilter] = useState(null);

  const [filterMessage, setFilterMessage] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    date: "",
  });

  const [currentPage, setCurrentPage] = useState(1);

  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const rowRefs = useRef({});


  /*-------------Mark as read --------*/
  const markAsRead = async (id) => {
    try {
      await fetch(`${import.meta.env.VITE_BASE_URL}/api/contact-messages/${id}/read`, {
        method: "PATCH",
      });
      // setMessages(prev => prev.map(m => m._id === id ? { ...m, read: true } : m));
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- FETCH ---------------- */
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BASE_URL}/api/contact-messages`
        );
        const data = await res.json();
        setMessages(data.map(m => ({ ...m, read: m.read ?? false })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadMessages();
  }, []);

  /* ---------------- FILTER + PAGINATION ---------------- */
  const safeText = (val) =>
    val !== undefined && val !== null ? val.toString().toLowerCase() : "";
  const filteredMessages = messages
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter((msg) => {
      return (
        safeText(msg.name).includes(safeText(filterMessage.name)) &&
        safeText(msg.email).includes(safeText(filterMessage.email)) &&
        safeText(msg.phone).includes(safeText(filterMessage.phone)) &&
        safeText(msg.service).includes(safeText(filterMessage.service)) &&
        safeText(msg.message).includes(safeText(filterMessage.message)) &&
        safeText(new Date(msg.createdAt).toLocaleDateString())
          .includes(safeText(filterMessage.date))
      );
    });

  useEffect(() => {
    setCurrentPage(1);
    setActiveFilter(null);
    setFilterMessage({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
      date: "",
    });
  }, []);


  const startIndex = (currentPage - 1) * 10;
  const paginatedMessages = filteredMessages.slice(startIndex, startIndex + 10);

  /* ---------------- HIGHLIGHT SCROLL ---------------- */
  useEffect(() => {
    if (highlightId && rowRefs.current[highlightId]) {
      rowRefs.current[highlightId].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlightId, paginatedMessages]);

  useEffect(() => {
  if (highlightId) {
    setActiveHighlight(highlightId);
  }
}, [highlightId]);

useEffect(() => {
  if (!activeHighlight) return;

  const t = setTimeout(() => setActiveHighlight(null), 3000);
  return () => clearTimeout(t);
}, [activeHighlight]);

  /* ---------------- MODAL SCROLL LOCK ---------------- */
  useEffect(() => {
    document.body.style.overflow = showPreview ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showPreview]);

  if (loading) {
    return <p className="p-6">Loading messages...</p>;
  }




  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Messages</h1>

      <div className="overflow-x-auto bg-white rounded-xl">

        <table className="w-full shadow-lg bg-gray-100 flex-grow">
          <thead className="bg-gray-800 text-slate-200">
            {/* HEADER ROW */}
            <tr>
              {columns.map(col => (
                <th
                  key={col.field}
                  onClick={() => {
                    setActiveFilter(col.field);
                    setFilterMessage({
                      name: "",
                      email: "",
                      phone: "",
                      service: "",
                      message: "",
                      date: "",
                    });
                  }}
                  className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200 cursor-pointer 
        select-none"
                >
                  {col.label}
                  <div className="flex flex-col">
                    {activeFilter === col.field && (
                      <input
                        type="text"
                        placeholder={`Search ${col.label}`}
                        value={filterMessage[col.field]}
                        onChange={(e) =>
                          setFilterMessage(prev => ({
                            ...prev,
                            [col.field]: e.target.value,
                          }))
                        }
                        className="mt-2 px-2 py-1 border rounded-md text-sm w-[70%]"
                        autoFocus={activeFilter === col.field}
                      />

                    )}
                  </div>

                </th>
              ))}
              <th className="p-3 text-center font-semibold text-slate-200 dark:text-slate-200">View</th>
            </tr>

            {/* FILTER ROW */}
            {/* {activeFilter && (
              <tr className="bg-gray-700">
                {columns.map(col => (
                  <th key={col.field} className="p-2">
                    <input
                      type="text"
                      placeholder={`Search ${col.label}`}
                      value={filterMessage[col.field]}
                      onChange={(e) =>
                        setFilterMessage(prev => ({
                          ...prev,
                          [col.field]: e.target.value,
                        }))
                      }
                      className="w-full px-2 py-1 rounded text-sm text-black"
                      autoFocus={activeFilter === col.field}
                    />
                  </th>
                ))}
                <th />
              </tr>
            )} */}
          </thead>


          <tbody>
            {paginatedMessages.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No messages found
                </td>
              </tr>
            ) : (
              paginatedMessages.map(msg => (
                <tr 
                 ref={el => (rowRefs.current[msg._id] = el)}
                key={msg._id}
                className={`transition-colors duration-500
    ${msg._id === activeHighlight
      ? "bg-yellow-100 animate-pulse"
      : ""
    }
  `}>
                  <td className="p-2">{msg.name}</td>
                  <td className="p-2">{msg.email}</td>
                  <td className="p-2">{msg.phone}</td>
                  <td className="p-2">{msg.service}</td>
                  <td className="p-2">{msg.message?.slice(0, 30)}...</td>
                  <td className="p-2">
                    {new Date(msg.createdAt).toLocaleString()}
                  </td>
                  <td className="p-2 text-end relative">
                    {!msg.read && (
                      <span className="absolute right-8 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        N
                      </span>
                    )}

                    <button
                      onClick={async () => {
                        await markAsRead(msg._id);
                        setSelectedMessage(msg);
                        setShowPreview(true);
                        setMessages(prev =>
                          prev.map(m =>
                            m._id === msg._id ? { ...m, read: true } : m
                          )
                        );
                        setActiveHighlight(null);
                      }}
                    >
                      <Eye className="w-5 h-5 text-blue-500 hover:text-blue-700" />
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>

      </div>
      {showPreview && selectedMessage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[600px]">
            <h2 className="text-lg font-semibold mb-4">Message Preview</h2>
            <p className="mb-4">Name: {selectedMessage.name}</p>
            <p className="mb-4">Email: {selectedMessage.email}</p>
            <p className="mb-4">Phone: {selectedMessage.phone}</p>
            <p className="mb-4">Service: {selectedMessage.service}</p>
            <p className="mb-4">Message: {selectedMessage.message}</p>
            <p className="mb-4">Date: {selectedMessage.createdAt}</p>
            <button
              onClick={() => setShowPreview(false)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
