"use client";

import React, { useState } from "react";
import {
  MdDashboard,
  MdInventory,
  MdShoppingCart,
  MdPeople,
  MdAssessment,
  MdSettings,
  MdLogout,
  MdKeyboardArrowDown,
  MdKeyboardArrowRight,
} from "react-icons/md";

// import { IconType } from "react-icons";
const LeftSuper = ({ activeTab, setActiveTab }: any) => {
  const [isProductsOpen, setIsProductsOpen] = useState(true);

  type MenuItem = {
    name: string;
    href: string;
    icon: any;
  };
  const menuItems: MenuItem[] = [
    {
      name: "Products Analytics",
      href: "/super-dashboard/analytics",
      icon: MdDashboard,
    },
    {
      name: "Products",
      icon: MdInventory,
      href: "/product-upload",
    },
    {
      name: "Orders",
      href: "/super-dashboard/orders",
      icon: MdShoppingCart,
    },
    {
      name: "Customers",
      href: "/super-dashboard/customers",
      icon: MdPeople,
    },
    {
      name: "Reports",
      href: "/super-dashboard/reports",
      icon: MdAssessment,
    },
    {
      name: "Settings",
      href: "/super-dashboard/settings",
      icon: MdSettings,
    },
  ];

  const handleTabClick = (href: any) => {
    setActiveTab(href);
  };

  const handleParentClick = (item: any) => {
    // Toggle submenu
    setIsProductsOpen(!isProductsOpen);
    // Set active tab to the parent's href
    setActiveTab(item.href);
  };

  const isActive = (href: string) => activeTab === href;

  return (
    <div className="w-64 h-screen bg-[#1a2332] text-white flex flex-col fixed left-0 top-0">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-700/50">
        <h2 className="text-2xl font-bold text-white">Super Admin</h2>
        <p className="text-gray-300 text-sm mt-1">Dashboard Panel</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <li key={item.name}>
                <button
                  onClick={() => handleTabClick(item.href)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-600 hover:text-white transition-all duration-200">
          <MdLogout size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default LeftSuper;
