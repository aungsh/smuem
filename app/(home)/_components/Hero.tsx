import { PointerHighlight } from "@/components/ui/pointer-highlight";
import Chapters from "./Chapters";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "700",
  style: "italic",
});

export default function Hero() {
  return (
    <>
      <div className="mx-10 h-screen">
        <div>
          <Image
            src="/smu-logo.png"
            alt="Singapore Management University Logo"
            className="mt-4"
            width={200}
            height={100}
          />
          <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mt-10">
            We are a{" "}
            <em className={`${playfair.className}`}>business collaboration</em>{" "}
            <br />
            centre for research on <br />
            <PointerHighlight
              rectangleClassName="bg-yellow-200 dark:bg-neutral-700 border-neutral-300 dark:border-neutral-600"
              pointerClassName="text-yellow-300"
            >
              <span className="relative z-10">emerging markets</span>
            </PointerHighlight>
          </div>
        </div>
        <div className="mt-8 text-lg font-medium text-gray-600">
          Discover more
        </div>
      </div>
      <Image
        src="/cbd4.png"
        alt="Marina Bay Sands"
        className="mt-4 w-full"
        width={5461}
        height={3072}
      />
    </>
  );
}
