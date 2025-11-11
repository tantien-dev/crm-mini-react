import { useState, useMemo } from "react";

export default function CustomerTable({ data, onDelete, onEdit }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // 🟣 Sắp xếp dữ liệu
  const sortedData = useMemo(() => {
    const sorted = [...data];
    if (sortConfig.key) {
      sorted.sort((a, b) => {
        const valA = String(a[sortConfig.key] || "").toLowerCase();
        const valB = String(b[sortConfig.key] || "").toLowerCase();
        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sorted;
  }, [data, sortConfig]);

  // 🧮 Tổng số trang
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  // 🟢 Dữ liệu của trang hiện tại
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 🟠 Xử lý sắp xếp
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // 🟣 Chuyển trang
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // 🟢 Đổi số lượng hiển thị mỗi trang
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  if (data.length === 0)
    return (
      <p className="text-center text-gray-500 italic py-6 bg-gray-50 rounded-xl border border-gray-200">
        Không có khách hàng nào.
      </p>
    );

  return (
    <div className="bg-white shadow-lg rounded-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center px-5 py-3 border-b bg-gray-50">
        <h2 className="font-semibold text-gray-700 text-lg">
          Danh sách khách hàng
        </h2>
        <span className="text-sm text-gray-500">
          Tổng cộng:{" "}
          <span className="font-semibold text-indigo-600">{data.length}</span>{" "}
          khách hàng
        </span>
      </div>

      {/* Bảng dữ liệu */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-indigo-600 text-white text-sm">
            <tr>
              {["name", "email", "phone"].map((key) => (
                <th
                  key={key}
                  onClick={() => handleSort(key)}
                  className="py-3 px-4 font-semibold uppercase tracking-wide cursor-pointer select-none hover:bg-indigo-700 transition-colors whitespace-nowrap"
                >
                  {key === "name"
                    ? "Tên"
                    : key === "email"
                    ? "Email"
                    : "Số điện thoại"}{" "}
                  {sortConfig.key === key && (
                    <span>{sortConfig.direction === "asc" ? "▲" : "▼"}</span>
                  )}
                </th>
              ))}
              <th className="py-3 px-4 font-semibold uppercase tracking-wide text-center whitespace-nowrap">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((c, index) => (
              <tr
                key={c.id}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-indigo-50 transition-colors duration-200`}
              >
                <td className="py-3 px-4 border-t border-gray-200 font-medium text-gray-800">
                  {c.name}
                </td>
                <td className="py-3 px-4 border-t border-gray-200 text-gray-600">
                  {c.email}
                </td>
                <td className="py-3 px-4 border-t border-gray-200 text-gray-600">
                  {c.phone || "—"}
                </td>
                <td className="py-3 px-4 border-t border-gray-200 text-center">
                  <div className="flex justify-center space-x-3">
                    <button
                      onClick={() => onEdit(c)}
                      className="px-3 py-1.5 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium transition"
                    >
                      ✏️ Sửa
                    </button>
                    <button
                      onClick={() => onDelete(c.id)}
                      className="px-3 py-1.5 rounded-md bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
                    >
                      🗑️ Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-5 py-4 bg-gray-50 border-t gap-3">
        {/* Hiển thị số lượng mỗi trang */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Hiển thị:</span>
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className="border rounded-md px-2 py-1 text-gray-700 focus:ring-2 focus:ring-indigo-400"
          >
            {[5, 10, 20].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <span>mục / trang</span>
        </div>

        {/* Nút chuyển trang */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-indigo-500 hover:bg-indigo-600 text-white"
            }`}
          >
            ◀
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                currentPage === i + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-white border text-gray-700 hover:bg-indigo-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-indigo-500 hover:bg-indigo-600 text-white"
            }`}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}
