import Categories from "../../components/client/Categories";
import Featured from "../../components/client/Featured";
import RecentPost from "../../components/client/RecentPost";
import TrendingWeek from "../../components/client/TrendingWeek";

const TrendingLayout = () => {
  return (
    <section className="w-full py-10">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* LEFT + RIGHT LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[15%]">
            <Categories />
            <div className="mt-3">
              <RecentPost />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[82%]">
            <TrendingWeek />
            <div className="mt-3">
              <Featured />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingLayout;
