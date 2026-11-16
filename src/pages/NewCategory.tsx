// import React from "react";
import Sidebar from "../components/constants/Sidebar";
import CategoryForm from "../components/categoryForm";

const Users = () => {
  return (
    <div className="admin-shell flex">
      <Sidebar />
      <div className="admin-content">
        <CategoryForm />
      </div>
    </div>
  );
};

export default Users;
