import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Card,
  Popconfirm,
  Switch,
  Tag,
  message,
} from "antd";
import { useEffect, useState } from "react";
import {
  subscribeCouriers,
  addCourier,
  deleteCourier,
  toggleCourierAvailability,
} from "../services/couriers.service";

const CouriersTable = () => {
  const [couriers, setCouriers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const unsub = subscribeCouriers(setCouriers);
    return () => unsub();
  }, []);

  const handleAdd = async () => {
    try {
      const values = await form.validateFields();
      await addCourier(values);
      message.success("Курьер добавлен");
      form.resetFields();
      setOpen(false);
    } catch {
      message.error("Ошибка добавления");
    }
  };

  const columns = [
    {
      title: "Имя",
      dataIndex: "name",
    },
    {
      title: "Рейтинг",
      dataIndex: "rating",
      render: (r) => <Tag color="gold">{r}</Tag>,
    },
    {
      title: "Стаж",
      dataIndex: "experience",
    },
    {
      title: "Доступен",
      dataIndex: "isAvailable",
      render: (_, r) => (
        <Switch
          checked={r.isAvailable}
          onChange={() =>
            toggleCourierAvailability(r.id, r.isAvailable)
          }
        />
      ),
    },
    {
      title: "Действие",
      render: (_, r) => (
        <Popconfirm
          title="Удалить курьера?"
          onConfirm={() => deleteCourier(r.id)}
        >
          <Button danger>Удалить</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <Card
      title="Курьеры"
      extra={<Button onClick={() => setOpen(true)}>Добавить</Button>}
    >
      <Table
        rowKey="id"
        dataSource={couriers}
        columns={columns}
        pagination={{ pageSize: 8 }}
      />

      <Modal
        title="Новый курьер"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleAdd}
        okText="Добавить"
        cancelText="Отмена"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Имя"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="experience"
            label="Стаж"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="rating"
            label="Рейтинг"
            rules={[{ required: true }]}
          >
            <Input type="number" min={0} max={5} step={0.1} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default CouriersTable;
