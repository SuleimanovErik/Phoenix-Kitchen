import { useState } from "react";
import AdminLayout from "./AdminLayout";
import UsersTable from "./users/UsersTable";
import CouriersTable from "./couriers/CouriersTable";
import RestaurantsTable from "./restaurants/RestaurantsTable";

const AdminPanel = () => {
  const [active, setActive] = useState("users");

  return (
    <AdminLayout active={active} setActive={setActive}>
      {active === "users" && <UsersTable />}
      {active === "restaurants" && <RestaurantsTable />}
      {active === "couriers" && <CouriersTable />}
    </AdminLayout>
  );
};

export default AdminPanel;
