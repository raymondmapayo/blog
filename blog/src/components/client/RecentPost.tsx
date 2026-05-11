import React from "react";
import { trendingData } from "../../utils/trendingData";

const RecentPost = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-3">
      {/* TITLE */}
      <h3 className="text-base font-semibold text-gray-900 mb-3">
        Recent Posts
      </h3>

      {/* LIST */}
      <div className="flex flex-col gap-3">
        {trendingData.slice(0, 5).map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.title}
              className="w-12 h-12 rounded-md object-cover"
            />

            {/* TEXT */}
            <div className="flex flex-col leading-tight">
              {/* TITLE */}
              <span className="text-sm font-semibold text-gray-800 leading-snug">
                {item.title.split(" ").slice(0, -1).join(" ")}
                <br />
                {item.title.split(" ").slice(-1)}
              </span>

              {/* DATE */}
              <span className="text-xs font-medium text-gray-500 mt-[2px]">
                {item.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPost;
