import { useState, useEffect, useRef } from "react";
import { Search, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchBar({
  value,
  onSearch,
  filterField,
  onFilterChange,
  allCustomers = [],
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef(null);

  // 🧠 Lọc gợi ý theo trường đang chọn
  useEffect(() => {
    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filtered = allCustomers.filter((c) => {
      const fieldValue = String(c?.[filterField] || "").toLowerCase();
      return fieldValue.includes(value.toLowerCase());
    });

    setSuggestions(filtered.slice(0, 5));
  }, [value, filterField, allCustomers]);

  // 🧹 Ẩn danh sách khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✨ Highlight phần trùng khớp
  const highlightMatch = (text) => {
    const query = value.trim();
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="bg-yellow-200 font-semibold text-indigo-700">
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-xl mx-auto flex flex-col gap-2 px-1"
    >
      {/* 🔍 Thanh tìm kiếm + Bộ lọc */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:overflow-visible overflow-x-auto">
        {/* Ô tìm kiếm */}
        <div className="relative flex-grow min-w-[220px]">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Tìm kiếm khách hàng..."
            value={value}
            onChange={(e) => {
              onSearch(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-indigo-400 
                       placeholder-gray-400 transition duration-150"
          />
          {value && (
            <button
              onClick={() => {
                onSearch("");
                setSuggestions([]);
              }}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Bộ lọc */}
        <select
          value={filterField}
          onChange={(e) => onFilterChange(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 
                     focus:ring-2 focus:ring-indigo-400 shadow-sm flex-shrink-0"
        >
          <option value="name">Tên</option>
          <option value="email">Email</option>
          <option value="phone">Số điện thoại</option>
        </select>
      </div>

      {/* 💡 Danh sách gợi ý */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-1 left-0 w-full bg-white border border-gray-200 
                       rounded-lg shadow-lg z-10 max-h-60 overflow-auto"
          >
            {suggestions.map((c) => (
              <motion.li
                key={c.id}
                onClick={() => {
                  onSearch(c[filterField]);
                  setShowSuggestions(false);
                }}
                className="flex items-center gap-3 px-4 py-2 hover:bg-indigo-50 cursor-pointer 
                           transition text-sm text-gray-700"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <User size={18} className="text-indigo-500" />
                </motion.div>
                <div>
                  {filterField === "name" && (
                    <>
                      {highlightMatch(c.name)}{" "}
                      <span className="text-gray-500 text-xs">— {c.email}</span>
                    </>
                  )}
                  {filterField === "email" && (
                    <>
                      {highlightMatch(c.email)}{" "}
                      <span className="text-gray-500 text-xs">— {c.name}</span>
                    </>
                  )}
                  {filterField === "phone" && (
                    <>
                      {highlightMatch(c.phone)}{" "}
                      <span className="text-gray-500 text-xs">— {c.name}</span>
                    </>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
