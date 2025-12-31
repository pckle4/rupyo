"use client";

import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Expense, PaymentType, UPIApp } from "@/types";
import { format } from "date-fns";
import { Trash2, Filter, Wallet, CreditCard, Banknote, Smartphone } from "lucide-react";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [filterPaymentType, setFilterPaymentType] = useState<PaymentType | "All">("All");
  const [filterUpiApp, setFilterUpiApp] = useState<UPIApp | "All">("All");

  useEffect(() => {
    const q = query(collection(db, "expenses"), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const expensesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Expense[];
      setExpenses(expensesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      await deleteDoc(doc(db, "expenses", id));
    }
  };

  const filteredExpenses = expenses.filter((expense) => {
    if (filterPaymentType !== "All" && expense.paymentType !== filterPaymentType) return false;
    if (filterPaymentType === "UPI" && filterUpiApp !== "All" && expense.upiApp !== filterUpiApp) return false;
    return true;
  });

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const getPaymentIcon = (type: PaymentType) => {
    switch (type) {
      case "UPI": return <Smartphone className="w-4 h-4 text-blue-500" />;
      case "Cash": return <Banknote className="w-4 h-4 text-green-500" />;
      case "Card": return <CreditCard className="w-4 h-4 text-purple-500" />;
      default: return <Wallet className="w-4 h-4 text-gray-500" />;
    }
  };

  if (loading) {
    return <div className="text-center py-10 text-gray-500">Loading expenses...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-3 text-gray-700 font-medium">
          <Filter className="w-4 h-4" />
          Filters
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={filterPaymentType}
            onChange={(e) => setFilterPaymentType(e.target.value as PaymentType | "All")}
            className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="All">All Payment Types</option>
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Other">Other</option>
          </select>

          {filterPaymentType === "UPI" && (
            <select
              value={filterUpiApp}
              onChange={(e) => setFilterUpiApp(e.target.value as UPIApp | "All")}
              className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none animate-in fade-in slide-in-from-left-2"
            >
              <option value="All">All UPI Apps</option>
              <option value="GPay">Google Pay</option>
              <option value="PhonePe">PhonePe</option>
              <option value="Paytm">Paytm</option>
              <option value="BHIM">BHIM</option>
              <option value="Other">Other</option>
            </select>
          )}
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
        <p className="text-indigo-100 text-sm font-medium mb-1">Total Expenses</p>
        <h3 className="text-3xl font-bold">₹ {totalAmount.toLocaleString("en-IN")}</h3>
        <p className="text-indigo-100 text-xs mt-2">
          {filteredExpenses.length} transaction{filteredExpenses.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-10 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            No expenses found matching your filters.
          </div>
        ) : (
          filteredExpenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex justify-between items-center group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  {getPaymentIcon(expense.paymentType)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{expense.reason}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                    <span>{format(expense.date.toDate(), "dd MMM yyyy")}</span>
                    <span>•</span>
                    <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
                      {expense.paymentType} {expense.paymentType === "UPI" && `(${expense.upiApp})`}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="font-bold text-gray-900">
                  -₹{expense.amount.toLocaleString("en-IN")}
                </span>
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50 opacity-0 group-hover:opacity-100"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
