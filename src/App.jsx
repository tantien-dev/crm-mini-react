import { useState, useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerTable from "./components/CustomerTable";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "https://crm-mini-backend.onrender.com/customers";

function App() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterField, setFilterField] = useState("name"); // 🆕 Bộ lọc tìm kiếm theo trường
  const [editingCustomer, setEditingCustomer] = useState(null);

  // 🟢 Đọc dữ liệu từ API khi app khởi động
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Lỗi khi tải dữ liệu khách hàng!");
        const data = await res.json();
        setCustomers(data.map((c) => ({ ...c, phone: c.phone ?? "" })));
      } catch (err) {
        toast.error("Không thể tải dữ liệu 😢", { icon: "⚠️" });
        console.error("Lỗi tải dữ liệu:", err);
      }
    };
    fetchCustomers();
  }, []);

  // 🟢 Thêm hoặc cập nhật khách hàng
  const addCustomer = async (customer) => {
    try {
      if (editingCustomer) {
        const res = await fetch(`${API_URL}/${editingCustomer.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...editingCustomer, ...customer }),
        });
        if (!res.ok) throw new Error("Lỗi khi cập nhật khách hàng!");
        const updated = await res.json();
        setCustomers(customers.map((c) => (c.id === updated.id ? updated : c)));
        setEditingCustomer(null);
        toast.success("Cập nhật khách hàng thành công 🎉");
      } else {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(customer),
        });
        if (!res.ok) throw new Error("Lỗi khi thêm khách hàng!");
        const newCustomer = await res.json();
        setCustomers([...customers, newCustomer]);
        toast.success("Thêm khách hàng mới thành công 🎊");
      }
    } catch (err) {
      toast.error("Đã có lỗi xảy ra 😢", { icon: "⚠️" });
      console.error("Chi tiết lỗi:", err);
    }
  };

  // 🟢 Xóa khách hàng
  const deleteCustomer = async (id) => {
    const confirmDelete = window.confirm(
      "Bạn có chắc muốn xóa khách hàng này?"
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Lỗi khi xóa khách hàng!");
      setCustomers(customers.filter((c) => c.id !== id));
      toast.info("Đã xóa khách hàng 🗑️");
    } catch (err) {
      toast.error("Không thể xóa khách hàng 😢", { icon: "⚠️" });
      console.error("Lỗi xóa khách hàng:", err);
    }
  };

  // 🟢 Chọn khách hàng để chỉnh sửa
  const editCustomer = (customer) => setEditingCustomer(customer);

  // 🟢 Lọc danh sách theo từ khóa & trường được chọn
  const filteredCustomers = customers.filter((c) => {
    const query = (searchTerm || "").toLowerCase();
    const fieldValue = String(c?.[filterField] || "").toLowerCase();
    return fieldValue.includes(query);
  });

  // 🟣 Giao diện chính
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          📋 React CRM Mini
        </h1>

        {/* Form thêm / sửa */}
        <CustomerForm onAdd={addCustomer} editingCustomer={editingCustomer} />

        {/* Thanh tìm kiếm nâng cao */}
        <div className="mt-6">
          <SearchBar
            value={searchTerm}
            onSearch={setSearchTerm}
            filterField={filterField}
            onFilterChange={setFilterField}
            allCustomers={customers}
          />
        </div>

        {/* Bảng danh sách khách hàng */}
        <div className="mt-6">
          <CustomerTable
            data={filteredCustomers}
            onDelete={deleteCustomer}
            onEdit={editCustomer}
          />
        </div>

        <footer className="mt-6 text-center text-sm text-gray-500">
          © 2025 CRM Mini Project — built with ❤️ by Tan Tien - Dev
        </footer>
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default App;
