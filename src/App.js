import React, { useState } from "react";
import data from "./data.json";
import DataTable from "./components/DataTable";
import DataCharts from "./components/DataCharts";
import { motion } from "framer-motion";
import { Input } from "./components/ui/input";
import { Select } from "./components/ui/select";

/**
 * Main App component
 * Contains filters, charts, and table
 * Fully responsive dashboard layout
 */
function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  // Filter data based on category, status, and search input
  const filtered = data.filter((row) => {
    return (
      (category === "All" || row.category === category) &&
      (status === "All" || row.status === status) &&
      (search === "" ||
        row.department.toLowerCase().includes(search.toLowerCase()) ||
        row.supplier.toLowerCase().includes(search.toLowerCase()) ||
        row.location.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Dashboard title */}
      <motion.h1
        className="text-3xl font-bold text-gray-800 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
         JSON Data Visualizer
      </motion.h1>

      {/* Filters Section */}
      <div className="flex flex-wrap  gap-4 mb-6">
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-40"
        >
          <option value="All">All Categories</option>
          <option value="A">Category A</option>
          <option value="B">Category B</option>
          <option value="C">Category C</option>
        </Select>

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-40"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </Select>

        <Input
          type="text"
          placeholder="Search Department / Supplier / Location"
          className="w-80"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Dashboard layout: charts and table side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Charts container */}
        <motion.div
          className="bg-white rounded-2xl shadow p-4 border border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <DataCharts data={filtered} />
        </motion.div>

        {/* Table container */}
        <motion.div
          className="bg-white rounded-2xl shadow p-4 border border-gray-200 overflow-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <DataTable data={filtered} />
        </motion.div>
      </div>
    </div>
  );
}

export default App;
