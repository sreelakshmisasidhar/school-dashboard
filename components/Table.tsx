interface TableProps {
  headers: string[];
  data: Record<string, string | number>[];
}

export default function Table({ headers, data }: TableProps) {
  if (data.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-4">No data available</p>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="w-full border-collapse">
        <thead className="bg-gray-200">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="border p-2 text-left font-medium"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              {Object.values(row).map((value, i) => (
                <td key={i} className="border p-2">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}