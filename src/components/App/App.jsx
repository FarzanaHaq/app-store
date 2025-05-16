import { Link } from "react-router";

import { FaStar } from "react-icons/fa";

const App = ({ item }) => {
  return (
    <Link to={`detail/${item.id}`}>
      <div className="card rounded-2xl bg-base-100 mt-5 w-[230px]">
     
        <figure>
          <img
          className="rounded-2xl h-[230px]"
            src={item.thumbnail}
            alt="Shoes"
          />
        </figure>
        <div className="card-body ml-0 pl-0">
          <h2 className="card-title text-gray-800">{item.name}</h2>
          <p className="text-[#5B5f54] text-[15px] font-medium">{item.downloads} Downloads</p>
          <p className="flex items-center gap-2"><span className="text-[#5B5f54] text-[15px] font-medium mt-0.5">{item.rating}</span><span className="text-yellow-400"><FaStar /></span></p>
        </div>
      </div>
    </Link>
  );
};

export default App;
