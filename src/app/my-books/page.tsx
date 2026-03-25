// without table implementaion

// "use client";

// import { useEffect, useState } from "react";
// import { getMyIssues, returnBook } from "@/services/issueService";

// export default function MyBooks() {
//   const [data, setData] = useState([]);

//   const load = async () => {
//     const res = await getMyIssues();
//     setData(res.data.data);
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   return (
//     // <div className="p-6 grid grid-cols-3 gap-4">
//     //  <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
//     <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//       {data.map((i: any) => (
//         <div key={i.id} className="bg-white p-4 shadow">
//           <img
//             src={i.book?.image}
//             className="h-48 w-full object-cover rounded-lg mb-3"
//           />

//           <p className="text-lg font-semibold">{i.book?.title}</p>

//           <p className="p-3 text-sm">Issue Date: {i.issueDate}</p>

//           <p className="p-3 text-sm">Return Date: {i.returnDate}</p>

//           <p>{i.status}</p>

//           {i.status === "issued" && (
//             <button
//               onClick={() => returnBook(i.id).then(load)}
//               className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
//             >
//               Return
//             </button>
//           )}
//         </div>
//       ))}
//       {/* </div> */}
//     </div>
//     </div>
//   );
// }

// with table implementaion
"use client";

import { useEffect, useState } from "react";
import { getMyIssues, returnBook } from "@/services/issueService";
import { toast } from "react-toastify";

export default function MyBooks() {


  const [data, setData] = useState([]);

  const [issues, setIssues] = useState<any[]>([]);
  const load = async () => {
    const res = await getMyIssues();
     
    setData(res.data.data);
     
  };

  useEffect(() => {
    load();
  
  }, []);

  const handleReturn = async (id: string) => {
    setIssues((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: "returned", returnDate: new Date() } : i,
      ),
    );

    try {
      await returnBook(id);
      toast.success("Book return successfully");
    } catch (err: any) {
      // alert(err.response?.data?.message);

      const message = err.response?.data?.message;
      toast.error(message);

      load();
    }
  };

  return (
    <div className="p-6">
      {/* </div> <div className="p-6 grid grid-cols-3 gap-4">
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
   <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
   <div className="grid grid-cols-1 md:grid-cols-3 gap-4"> */}

      <table className="w-full border bg-white shadow rounded-lg">
        <thead className="bg-gray-100 text-left text-sm">
          <tr>
            <th className="p-3">Image</th>
            <th className="p-3">Title</th>
            <th className="p-3">Issue Date</th>
            <th className="p-3">Return Date</th>
            {/* <th className="p-3">Status</th>
        <th className="p-3">Action</th> */}
          </tr>
        </thead>
        <tbody>
          {data.map((i: any) => (
            <tr key={i.id} className="border-t hover:bg-gray-50 transition">
              <td className="p-3">
                <img
                  src={i.book?.image}
                  className="h-48 w-full object-cover rounded-lg mb-3"
                />
              </td>
              <td className="p-3">
                <p className="text-lg font-semibold">{i.book?.title}</p>
              </td>
              <td className="p-3">
                <p className="p-3 text-sm">Issue Date: {i.issueDate}</p>
              </td>

              <td className="p-3">
                <p className="p-3 text-sm">Return Date: {i.returnDate}</p>
              </td>
              <td className="p-3">
                <p>{i.status}</p>

                {/* {i.status === "issued" && (
                  <button
                    onClick={() => returnBook(i.id).then(load)}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                  >
                    
                    Return
                  </button>
                )} */}

                 {i.status === "issued" ? (
                      <button
                        onClick={() => handleReturn(i.id).then(load)}
                        // disabled={loading}
                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50"
                      >
                        Return
                      </button>
                    ) : (
                      <span className="text-gray-400 text-sm">Completed</span>
                    )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
