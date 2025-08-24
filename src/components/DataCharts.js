import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";

/**
 * DataCharts component
 * Displays line chart for values and bar chart for quantity by category
 * Fully responsive and styled to match dashboard cards
 */
const DataCharts = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Line Chart for Value Trends */}
      <div className="bg-white rounded-2xl shadow p-4 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Value Trends
        </h2>
        <LineChart width={700} height={300} data={data} className="mx-auto">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="value1" stroke="#2563eb" />
          <Line type="monotone" dataKey="value2" stroke="#16a34a" />
          <Line type="monotone" dataKey="value3" stroke="#dc2626" />
        </LineChart>
      </div>

      {/* Bar Chart for Quantity by Category */}
      <div className="bg-white rounded-2xl shadow p-4 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Quantity by Category
        </h2>
        <BarChart width={700} height={300} data={data} className="mx-auto">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="quantity" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </div>
    </div>
  );
};

export default DataCharts;
