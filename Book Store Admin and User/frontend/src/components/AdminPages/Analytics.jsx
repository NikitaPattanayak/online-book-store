import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../../pages/Loader";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [monthlySales, setMonthlySales] = useState([]);
  const [weeklySales, setWeeklySales] = useState([]);
  const [topSellingBooks, setTopSellingBooks] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          "http://localhost:1000/api/v1/get-all-orders",
          { headers }
        );

        const orders = response.data.data || [];

        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];

        const monthlyMap = {
          Jan: 0,
          Feb: 0,
          Mar: 0,
          Apr: 0,
          May: 0,
          Jun: 0,
          Jul: 0,
          Aug: 0,
          Sep: 0,
          Oct: 0,
          Nov: 0,
          Dec: 0,
        };

        const weeklyMap = {
          Sun: 0,
          Mon: 0,
          Tue: 0,
          Wed: 0,
          Thu: 0,
          Fri: 0,
          Sat: 0,
        };

        const bookSalesMap = {};

        orders.forEach((item) => {
          const date = new Date(item.createdAt);
          const price = item.book?.price || 0;

          const month = monthNames[date.getMonth()];
          monthlyMap[month] += price;

          const dayIndex = date.getDay();
          const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
          const day = dayNames[dayIndex];
          weeklyMap[day] += price;

          if (item.book?._id) {
            const bookId = item.book._id;
            const bookTitle = item.book.title || "Unknown Book";

            if (!bookSalesMap[bookId]) {
              bookSalesMap[bookId] = {
                name: bookTitle,
                orders: 0,
                sales: 0,
              };
            }

            bookSalesMap[bookId].orders += 1;
            bookSalesMap[bookId].sales += price;
          }
        });

        const monthlyData = monthNames.map((month) => ({
          name: month,
          sales: monthlyMap[month],
        }));

        const weeklyOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const weeklyData = weeklyOrder.map((day) => ({
          name: day,
          sales: weeklyMap[day],
        }));

        const topBooksData = Object.values(bookSalesMap)
          .sort((a, b) => b.orders - a.orders)
          .slice(0, 5);

        setMonthlySales(monthlyData);
        setWeeklySales(weeklyData);
        setTopSellingBooks(topBooksData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen p-3 md:p-6 text-zinc-100 bg-zinc-950">
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Sales Analytics
        </h1>
        <p className="text-zinc-400 mt-2">
          View your store sales month wise, week wise, and top selling books
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 md:p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Monthly Sales
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="name" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.35}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 md:p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Weekly Sales
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="name" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip />
                <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 md:p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Top Selling Books
          </h2>

          {topSellingBooks.length === 0 ? (
            <p className="text-zinc-400">No sales data available.</p>
          ) : (
            <>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topSellingBooks}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                    <XAxis dataKey="name" stroke="#a1a1aa" />
                    <YAxis stroke="#a1a1aa" />
                    <Tooltip />
                    <Bar dataKey="orders" fill="#22c55e" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 space-y-3">
                {topSellingBooks.map((book, index) => (
                  <div
                    key={index}
                    className="bg-zinc-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2"
                  >
                    <div>
                      <p className="text-white font-semibold">{book.name}</p>
                      <p className="text-zinc-400 text-sm">
                        Total Orders: {book.orders}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-semibold">
                        Total Sales: ₹{book.sales}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;