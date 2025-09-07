import { ArrowRight, Check, Lock, Paperclip, Rocket } from "lucide-react";
import Navbar from "./Navbar";
import Hero from "./Hero";

const HomePage = () => (
  <>
    <div className="h-screen bg-[#000] p-12 flex ">
      <div className="w-full flex flex-col">
        <Navbar />
        <Hero />
      </div>
    </div>
    {/* <div className="h-32 bg-green-900">s</div> */}
  </>
);

export default HomePage;
