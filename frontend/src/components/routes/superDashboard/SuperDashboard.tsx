"use client";

import React, { useState } from "react";
import LeftSuper from "../super-admin/LeftSuper.js";
import RightSuper from "../super-admin/RightSuper.js";
// C:\Aryan\Projects\ABC\app2\src\components\super-admin\RightSuper.jsx
const SuperDashboard = () => {
  const [activeTab, setActiveTab] = useState("/super-dashboard/analytics");

  return (
    <div className="">
      <LeftSuper activeTab={activeTab} setActiveTab={setActiveTab} />
      <RightSuper activeTab={activeTab} />
    </div>
  );
};

export default SuperDashboard;
