"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Expense } from "@/types";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = ["#6366f1", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"];

export default function ExpenseChart() {
  const [data, setData] = useState<{ name: string; value: number }[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "expenses"), (snapshot) => {
      const expenses = snapshot.docs.map((doc) => doc.data()) as Expense[];
      
      // Group by Payment Type
      const grouped = expenses.reduce((acc, curr) => {
        const type = curr.paymentType;
        acc[type] = (acc[type] || 0) + curr.amount;
        return acc;
      }, {} as Record<string, number>);

      const chartData = Object.entries(grouped).map(([name, value]) => ({
        name,
        value,
      }));

      setData(chartData);
    });

    return () => unsubscribe();
  }, []);

  if (data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-[300px] flex items-center justify-center text-gray-400">
        No data to display
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Expenses by Payment Type</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
