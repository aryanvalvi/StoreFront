import Hero from "./Hero";
import Assurances from "./Assurances";
import Collection1 from "./newCollection/Collection1";
import NewArrival from "./NewArrival";
import Collection2 from "./newCollection/Collection2";
import Category from "./Category";
import ByChoice from "./ByChoice";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import { useAppSelector } from "../../../ReduxStore/hook/ReduxCustomHook";
import { useEffect } from "react";

const Home = () => {
  const authState = useAppSelector((state) => state.authReducer);

  // Access user data properly
  const user = authState?.user?.data;
  const isLoggedIn = Boolean(user?.id);
  useEffect(() => {}, [isLoggedIn]);
  return (
    <div className="flex flex-col items-center justify-center mt-35 md:mt-30">
      <div className="w-full max-w-[1920px] md:pl-10 md:pr-10 ">
        <Hero></Hero>
        <Assurances></Assurances>
      </div>
      <Collection1></Collection1>
      <div className="w-full max-w-[1920px] pl-10 pr-10 ">
        <NewArrival />
      </div>
      <Collection2></Collection2>
      <Category></Category>
      <div className="w-full max-w-[1920px] md:pl-10 md:pr-10 ">
        <ByChoice />
        <Testimonials></Testimonials>
        {/* <Footer></Footer> */}
      </div>
    </div>
  );
};

export default Home;
