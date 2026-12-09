import React from "react";
import AnalyticsDashboard from "./analytics/AnalyticsDashboard";

import AddProduct from "./AddSingleProducts/AddProduct";

const RightSuper = ({ activeTab }: any) => {
  return (
    <div className="font-sans">
      {/* <AnalyticsDashboard /> */}
      {/* <AddProduct></AddProduct> */}
      {/* <BulkProductUpload></BulkProductUpload> */}
      {/* <BulkStep1></BulkStep1> */}

      {activeTab === "/super-dashboard/analytics" && (
        <AnalyticsDashboard></AnalyticsDashboard>
      )}
      {activeTab === "/product-upload" && <AddProduct></AddProduct>}
    </div>
  );
};

export default RightSuper;
