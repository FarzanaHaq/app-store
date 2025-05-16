import { useEffect, useState } from "react";
import App from "../App/App";
import { Helmet } from "react-helmet";

const TrendingApp = () => {
  let [trending, setTrending] = useState(null);

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => {
        const sortedData = data.sort((a, b) => b.rating - a.rating);
        setTrending(sortedData);
      });
  }, [trending]);

  return (
    <div className=" ml-20">
        <Helmet>
                    <meta charSet="utf-8" />
                    <title>Apps</title>
                    <link rel="canonical" href="http://mysite.com/example" />
                </Helmet>
      <h1 className="mt-20 mb-5 text-2xl font-medium text-[#202124]">Trending Apps</h1>
     <div className="flex gap-10">
       {trending &&
        trending
          .slice(0, 4)
          .map((item, index) => <App key={index} item={item}></App>)}
     </div>
    </div>
  );
};

export default TrendingApp;
