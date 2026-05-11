import { Card } from "antd";
import { trendingData } from "../../utils/trendingData";

const TrendingWeek = () => {
  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-black text-xl sm:text-2xl md:text-3xl font-bold">
          Trending This Week
        </h2>

        <button className="text-sm text-orange-500 font-semibold hover:underline">
          Show All
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {trendingData.map((item) => (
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
                <div className="flex items-center gap-2">
                  <img
                    src={item.user.avatar}
                    className="w-8 h-8 rounded-full object-cover"
                  />

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-800 font-medium">
                      {item.user.name}
                    </span>

                    <span className="text-xs text-gray-400 whitespace-nowrap">
                      {item.date}
                    </span>
                  </div>
                </div>

                <button className="px-3 py-1.5 text-xs bg-orange-500 text-white font-medium rounded-full hover:bg-orange-600 transition-all duration-300 shadow-sm whitespace-nowrap">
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

export default TrendingWeek;
