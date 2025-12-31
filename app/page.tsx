"use client";

import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import ExpenseChart from "@/components/ExpenseChart";
import { Wallet } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-200">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Expense Tracker</h1>
            <p className="text-gray-500">Manage your daily expenses with ease</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form & Chart */}
          <div className="lg:col-span-5 space-y-8">
            <section>
              <ExpenseForm onSuccess={() => {}} />
            </section>
            <section>
              <ExpenseChart />
            </section>
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-7">
            <section>
              <ExpenseList />
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

