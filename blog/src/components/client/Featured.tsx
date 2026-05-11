import { Card } from "antd";
import { featuredData } from "../../utils/featuredData";

const Featured = () => {
  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-black text-xl sm:text-2xl md:text-3xl font-bold">
          Featured Article
        </h2>

        <button className="text-sm text-orange-500 font-semibold hover:underline">
          Show All
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {featuredData.map((item) => (
          <Card
            key={item.id}
            hoverable
            bodyStyle={{ padding: "14px", height: "100%" }}
            className="h-full flex flex-col rounded-lg overflow-hidden shadow-sm"
            cover={
              <img
                alt={item.title}
                src={item.image}
                className="h-36 object-cover"
              />
            }
          >
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 mt-2 flex-grow">
                {item.description}
              </p>

              <div className="mt-4 flex items-start justify-between">
                <button className="text-sm text-orange-500 font-medium hover:underline">
                  Read More
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Featured;
