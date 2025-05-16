import React from "react";

const Slide = () => {
  return (
  <div className="flex justify-center mt-14">
      <div>
      <div className="carousel max-w-6xl mx-auto  max-h-[500px]">
        <div id="item1" className="carousel-item w-full ">
          <img
            src="https://i.ibb.co/LDG9TPGR/unnamed.webp"
            className="w-full object-cover"
          />
        </div>
        <div id="item2" className="carousel-item w-full">
          <img
            src="https://i.ibb.co/HfxF17Ph/wind-archer-cookie-fire-spirit-cookie-and-stormbringer-cookie-in-a-split-image-of-cookie-run-kingdom.jpg"
            className="w-full object-cover"
          />
        </div>
        <div id="item3" className="carousel-item w-full">
          <img
            src="https://i.ibb.co/m5V4c1zC/unnamed-1.webp"
            className="w-full object-cover"
          />
        </div>
      </div>
      <div className="flex w-full justify-center gap-2 py-2">
        <a href="#item1" className="btn btn-xs">
          1
        </a>
        <a href="#item2" className="btn btn-xs">
          2
        </a>
        <a href="#item3" className="btn btn-xs">
          3
        </a>
      </div>
    </div>
  </div>
  );
};

export default Slide;
