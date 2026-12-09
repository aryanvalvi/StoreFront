import {
  MdAttachMoney,
  MdShoppingCart,
  MdInventory,
  MdTrendingUp,
  MdPeople,
} from "react-icons/md";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AnalyticsDashboard = () => {
  // Sample data - replace with real data from your API
  const dailySalesData = [
    { day: "Mon", sales: 42000 },
    { day: "Tue", sales: 38000 },
    { day: "Wed", sales: 51000 },
    { day: "Thu", sales: 46000 },
    { day: "Fri", sales: 62000 },
    { day: "Sat", sales: 78000 },
    { day: "Sun", sales: 65000 },
  ];

  const topSellingItems = [
    { id: 1, name: "Gold Chain Necklace 22K", sold: 145, revenue: "₹8,12,250" },
    { id: 2, name: "Diamond Stud Earrings", sold: 189, revenue: "₹12,28,350" },
    { id: 3, name: "Silver Bracelet Set", sold: 256, revenue: "₹3,84,680" },
    { id: 4, name: "Pearl Pendant Set", sold: 142, revenue: "₹4,21,300" },
    { id: 5, name: "Gold Bangles (Pair)", sold: 98, revenue: "₹7,35,760" },
  ];

  const recentOrders = [
    {
      id: "#ORD-1234",
      customer: "Priya Sharma",
      product: "Gold Chain Necklace 22K",
      amount: "₹56,000",
      status: "Completed",
      date: "2025-11-28",
    },
    {
      id: "#ORD-1235",
      customer: "Anita Patel",
      product: "Diamond Stud Earrings",
      amount: "₹65,000",
      status: "Pending",
      date: "2025-11-28",
    },
    {
      id: "#ORD-1236",
      customer: "Rahul Mehta",
      product: "Silver Bracelet Set",
      amount: "₹15,000",
      status: "Completed",
      date: "2025-11-27",
    },
    {
      id: "#ORD-1237",
      customer: "Sneha Gupta",
      product: "Pearl Pendant Set",
      amount: "₹29,650",
      status: "Shipped",
      date: "2025-11-27",
    },
    {
      id: "#ORD-1238",
      customer: "Kavita Reddy",
      product: "Gold Bangles (Pair)",
      amount: "₹75,080",
      status: "Completed",
      date: "2025-11-26",
    },
  ];

  const stats = [
    {
      title: "Total Sales",
      value: "₹36,82,340",
      change: "+12.5%",
      icon: MdAttachMoney,
      bgColor: "bg-neutral-500",
      changeColor: "text-neutral-600",
    },
    {
      title: "Total Orders",
      value: "830",
      change: "+8.2%",
      icon: MdShoppingCart,
      bgColor: "bg-neutral-500",
      changeColor: "text-neutral-600",
    },
    {
      title: "Total Products",
      value: "456",
      change: "+3.1%",
      icon: MdInventory,
      bgColor: "bg-purple-500",
      changeColor: "text-neutral-600",
    },
    {
      title: "Total Customers",
      value: "1,248",
      change: "+15.3%",
      icon: MdPeople,
      bgColor: "bg-orange-500",
      changeColor: "text-neutral-600",
    },
  ];

  const getStatusColor = (status: any) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen font-serif">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Products Analytics</h1>
        <p className="text-gray-600 mt-2">
          Overview of your jewellery store performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-gray-800 mt-2">
                  {stat.value}
                </h3>
                <p
                  className={`text-sm mt-2 flex items-center gap-1 ${stat.changeColor}`}
                >
                  <MdTrendingUp />
                  {stat.change} from last month
                </p>
              </div>
              <div className={`${stat.bgColor} p-4 rounded-full text-white`}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Sales Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Sales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3b82f6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Selling Items Bar Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Top Selling Items
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topSellingItems}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sold" fill="#0E333D" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Selling Products Table */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Top Selling Products
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  #
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Product Name
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Units Sold
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {topSellingItems.map((item, index) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-600">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">
                    {item.name}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{item.sold}</td>
                  <td className="py-3 px-4 text-green-600 font-semibold">
                    {item.revenue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Order ID
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Customer
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Product
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Amount
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800 font-medium">
                    {order.id}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{order.customer}</td>
                  <td className="py-3 px-4 text-gray-600">{order.product}</td>
                  <td className="py-3 px-4 text-gray-800 font-semibold">
                    {order.amount}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
