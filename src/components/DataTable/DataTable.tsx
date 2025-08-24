import { useState } from "react";
import clsx from "clsx";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: "single" | "multiple";
  onRowSelect?: (rows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<string>();
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    const newDir = sortKey === col.key && sortDir === "asc" ? "desc" : "asc";
    setSortKey(col.key);
    setSortDir(newDir);
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) => {
        const aVal = a[sortKey as keyof T];
        const bVal = b[sortKey as keyof T];
        if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
        if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
        return 0;
      })
    : data;

  const toggleSelect = (row: T) => {
    let updated: T[];
    if (selected.includes(row)) {
      updated = selected.filter((r) => r !== row);
    } else {
      updated = selectable === "single" ? [row] : [...selected, row];
    }
    setSelected(updated);
    onRowSelect?.(updated);
  };

  if (loading)
    return (
      <div className="p-6 text-center text-blue-500 animate-pulse">
        Loading data...
      </div>
    );

  if (!data.length)
    return (
      <div className="p-6 text-center text-gray-400">No data available</div>
    );

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md bg-white">
      <table className="w-full border-collapse">
        <thead className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
          <tr>
            {selectable && <th className="p-3"></th>}
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col)}
                className={clsx(
                  "p-3 text-left font-semibold tracking-wide select-none transition-colors duration-200",
                  col.sortable && "cursor-pointer hover:text-yellow-300"
                )}
              >
                <span className="flex items-center gap-1">
                  {col.title}
                  {sortKey === col.key && (
                    <span
                      className={clsx(
                        "transition-transform duration-300",
                        sortDir === "asc" ? "rotate-180" : ""
                      )}
                    >
                      ▲
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <tr
              key={row.id}
              className={clsx(
                "transition-all duration-300 hover:scale-[1.01] hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50",
                selected.includes(row) && "bg-yellow-100"
              )}
            >
              {selectable && (
                <td className="p-3 text-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-pink-500 cursor-pointer"
                    checked={selected.includes(row)}
                    onChange={() => toggleSelect(row)}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="p-3 text-gray-700 font-medium transition-colors duration-200"
                >
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
