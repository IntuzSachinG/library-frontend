"use client";

import { useEffect, useState } from "react";
import { getMyIssues, returnBook } from "@/services/issueService";

export default function MyBooks() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await getMyIssues();
    setData(res.data.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {data.map((i: any) => (
        <div key={i.id} className="bg-white p-4 shadow">
          <img src={i.book?.image} />

          <p>{i.book?.title}</p>

          <p>{i.status}</p>

          {i.status === "issued" && (
            <button
              onClick={() => returnBook(i.id).then(load)}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
            >
              Return
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
