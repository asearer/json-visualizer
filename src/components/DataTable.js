import React from "react";

/**
 * DataTable component
 * Displays JSON data in a spreadsheet-like, containerized table
 * Styled with Tailwind for professional dashboard appearance
 */
const DataTable = ({ data }) => {
  if (!data.length) {
    return <p className="text-gray-500 text-center py-4">No results found.</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto border border-gray-200">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-200">
          <tr>
            {Object.keys(data[0]).map((key) => (
              <th
                key={key}
                className="px-4 py-2 border border-gray-300 text-left text-gray-800 font-semibold"
              >
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.record_id}>
              {Object.values(row).map((val, idx) => (
                <td
                  key={idx}
                  className="px-4 py-2 border border-gray-300 text-gray-700"
                >
                  {val.toString()}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
