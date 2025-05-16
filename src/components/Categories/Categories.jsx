import { useEffect, useState } from "react";
import App from "../App/App";

const Categories = () => {
  let [trending, setTrending] = useState(null);

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())

      .then((data) => {
        setTrending(data);
      });
  }, [trending]);

  return (
    <div className="pl-20">
      <h1 className="mt-14 mb-5 text-2xl font-medium text-[#202124]">
        Productivity
      </h1>
      <div className="flex gap-10">
        {trending &&
          trending
            .filter((data) => data.category == "Productivity")
            .map((item, index) => <App key={index} item={item}></App>)}
      </div>
      <h1 className="mt-14 mb-5 text-2xl font-medium text-[#202124]">Gaming</h1>
      <div className="flex gap-10">
        {trending &&
          trending
            .filter((data) => data.category == "Gaming")
            .map((item, index) => <App key={index} item={item}></App>)}
      </div>
      <h1 className="mt-14 mb-5 text-2xl font-medium text-[#202124]">
        Education
      </h1>
      <div className="flex gap-10">
        {trending &&
          trending
            .filter((data) => data.category == "Education")
            .map((item, index) => <App key={index} item={item}></App>)}
      </div>
    </div>
  );
};

export default Categories;
