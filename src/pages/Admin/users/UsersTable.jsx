import { Table, Button, Popconfirm, Input, Tag, Card } from "antd";
import { useEffect, useState } from "react";
import { subscribeUsers, deleteUser } from "../services/users.service";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsub = subscribeUsers(setUsers);
    return () => unsub();
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { title: "Имя", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Роль",
      dataIndex: "role",
      render: (role) => (
        <Tag color={role === "admin" ? "red" : "blue"}>
          {role}
        </Tag>
      ),
    },
    {
      title: "Действие",
      render: (_, record) => (
        <Popconfirm
          title="Удалить пользователя?"
          onConfirm={() => deleteUser(record.id)}
        >
          <Button danger>Удалить</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <Card title="Пользователи">
      <Input.Search
        placeholder="Поиск..."
        style={{ marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Table
        rowKey="id"
        dataSource={filtered}
        columns={columns}
        pagination={{ pageSize: 8 }}
      />
    </Card>
  );
};

export default UsersTable;
