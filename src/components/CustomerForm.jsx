import { useState, useEffect } from "react";

export default function CustomerForm({ onAdd, editingCustomer }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (editingCustomer) {
      setFormData({
        name: editingCustomer.name,
        email: editingCustomer.email,
        phone: editingCustomer.phone || "",
      });
    } else {
      setFormData({ name: "", email: "", phone: "" });
    }
  }, [editingCustomer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("⚠️ Vui lòng nhập đủ thông tin!");
      return;
    }
    onAdd(formData);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 transition-all duration-300 hover:shadow-xl"
    >
      {/* Grid layout auto responsive */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Tên khách hàng */}
        <input
          type="text"
          placeholder="👤 Tên khách hàng"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition w-full"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="📧 Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition w-full"
        />

        {/* Số điện thoại */}
        <input
          type="tel"
          placeholder="📞 Số điện thoại (tuỳ chọn)"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition w-full"
        />

        {/* Nút hành động */}
        <button
          type="submit"
          className={`px-4 py-2.5 rounded-lg font-semibold shadow-sm transition duration-300 text-white w-full md:w-auto
            ${
              editingCustomer
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
        >
          {editingCustomer ? "💾 Cập nhật" : "➕ Thêm KH"}
        </button>
      </div>
    </form>
  );
}
