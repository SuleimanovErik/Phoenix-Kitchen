import { Layout, Menu } from "antd";
import {
  UserOutlined,
  ShopOutlined,
  CarOutlined,
} from "@ant-design/icons";

const { Sider, Content } = Layout;

const AdminLayout = ({ active, setActive, children }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme="dark">
        <h2 style={{ color: "#fff", textAlign: "center", margin: 16 }}>
          ADMIN
        </h2>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[active]}
          onClick={({ key }) => setActive(key)}
          items={[
            { key: "users", icon: <UserOutlined />, label: "Пользователи" },
            { key: "restaurants", icon: <ShopOutlined />, label: "Рестораны" },
            { key: "couriers", icon: <CarOutlined />, label: "Курьеры" },
          ]}
        />
      </Sider>

      <Layout>
        <Content style={{ padding: 24 }}>{children}</Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
