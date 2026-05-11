import { Card } from "antd";

const categories = ["All", "Pizza", "Burger", "Dessert", "Healthy", "Video"];

const Categories = () => {
  return (
    <Card
      size="small"
      className="shadow-sm rounded-lg"
      bodyStyle={{ padding: "10px" }}
    >
      <div className="flex flex-col gap-2">
        {categories.map((item, _index) => (
          <button className="text-left px-3 py-2 text-sm font-bold text-gray-800 rounded-md hover:bg-orange-500 hover:text-white transition">
            {item}
          </button>
        ))}
      </div>
    </Card>
  );
};

export default Categories;
