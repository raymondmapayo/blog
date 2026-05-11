import Footer from "../../components/client/Footer";
import HeroPage from "../../components/client/HeroPage";
import Subscribe from "../../components/client/Subscribe";
import TrendingLayout from "./TrendingLayout";

const LandingPage = () => {
  return (
    <div>
      <HeroPage />
      <TrendingLayout />
      <Subscribe />
      <Footer />
    </div>
  );
};

export default LandingPage;
