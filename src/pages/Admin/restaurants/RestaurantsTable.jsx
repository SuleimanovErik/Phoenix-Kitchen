import { Table, Card } from "antd";
import { useRestaurants } from "../../../store/restaurants-slice/restaurants-slice";

const RestaurantsTable = () => {
  const { data = [], isLoading } = useRestaurants();

  return (
    <Card title="Рестораны">
      <Table
        loading={isLoading}
        rowKey="id"
        dataSource={data}
        columns={[
          { title: "Название", dataIndex: "name" },
          { title: "Адрес", dataIndex: "address" },
          { title: "Телефон", dataIndex: "phone" },
        ]}
      />
    </Card>
  );
};

export default RestaurantsTable;
