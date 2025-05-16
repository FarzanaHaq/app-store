import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router";
import { addBook, getBooks } from "../../utils";
import { toast, ToastContainer } from "react-toastify";

const Details = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [rating, setRating] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [install, setInstall] = useState(false);
  const [review, setReview] = useState(false);

  const singleApp = data.find((d) => d.id == id);

  const handleRatingChange = (e) => {
    setRating(e.target.value);
  };

  const handleFeedbackChange = (e) => {
    setFeedback(e.target.value);
  };

  const handleClick = (params) => {
    setInstall(!install);
    addBook(params);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = getBooks();
    setReview(false);
    const findApp = user.find((d) => d.name == singleApp.name);
    if (findApp) {
      setReview(true);
    }

    if (review) {
      setSubmitted(true);
    } else {
      toast("Please install the app first");
    }
  };

  return (
    <div>
      {singleApp ? (
        <>
          <div className="bg-black pl-24 pb-10">
            <h1 className="text-5xl text-[#E8EAED] pt-20 font-medium">
              {singleApp.name}
            </h1>
            <p className="text-[#059B71] text-2xl font-normal mt-5">
              {singleApp.developer}
            </p>
            <p className="text-[#576267]">In-app purchases</p>
            <div className="flex gap-2 mt-8 justify-start">
              <div>
                <img
                  className="w-[55px] mr-8"
                  src={singleApp.thumbnail}
                  alt=""
                />
              </div>
              <div className="pr-10">
                <div className="text-white flex items-center gap-2 justify-center">
                  {singleApp.rating}
                  <FaStar></FaStar>
                </div>
                <div className="text-[#576267]">428K reviews</div>
              </div>
              <div className="px-10 border-x-2 border-white">
                <p className="text-white">{singleApp.downloads}+</p>
                <p className="text-[#576267]">Downloads</p>
              </div>
              <div className="px-10">
                <p className="text-white text-center">16+</p>
                <p className="text-[#576267]">Rated for 16+</p>
              </div>
            </div>
            <div>
              <button
                onClick={() => handleClick(singleApp)}
                className="btn  bg-[#059B71] border-none text-[18px] mt-8 font-medium"
              >
                {install ? "Uninstall" : "Install"} on Windows
              </button>
            </div>
            <div>
              <p className="text-[#576267] mt-8 w-[800px]">
                App store Games beta is required to install this game on
                Windows. By downloading the beta and the game, you agree to the
                Terms of Service and Terms of Service.{" "}
                <span className="underline">Learn more.</span>
              </p>
            </div>
          </div>
          <div className="max-w-6xl mx-auto pb-10">
            <div>
              <h1 className="mt-10 text-2xl font-medium text-[#202124]">
                About this app
              </h1>
              <p className="mt-5 mb-5 w-[700px] text-gray-500 font-medium">
                {singleApp.description}
              </p>
            </div>
            <div className="w-[700px] flex items-center justify-between">
              <div>
                <p className="text-[#202124] font-medium">Updated on</p>
                <p className="text-gray-500 font-medium">Apr 29, 2025</p>
              </div>
              <div>
                <p className="text-center text-[#202124] font-medium">
                  Available on
                </p>
                <p className="text-gray-500 font-medium">Android, Windows</p>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              {singleApp &&
                singleApp.features.map((item, index) => (
                  <p
                    className="btn btn-outline rounded-full text-gray-500 border-gray-500 font-medium"
                    key={index}
                  >
                    {item}
                  </p>
                ))}
            </div>
            <div>
              <h1 className="mt-10 text-2xl font-medium text-[#202124]">
                Rate this app
              </h1>
              <p className="text-gray-500 font-medium mb-3">
                Tell others what you think
              </p>
              <form onSubmit={handleSubmit}>
                <div className="rating">
                  <input
                    type="radio"
                    name="rating-2"
                    value="1"
                    onChange={handleRatingChange}
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="1 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    value="2"
                    onChange={handleRatingChange}
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="2 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    value="3"
                    onChange={handleRatingChange}
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="3 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    value="4"
                    onChange={handleRatingChange}
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="4 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    value="5"
                    onChange={handleRatingChange}
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="5 star"
                  />
                </div>
                <div>
                  <textarea
                    className="mt-5 border-gray-300 border-2"
                    placeholder="  Describe your experience"
                    value={feedback}
                    onChange={handleFeedbackChange}
                    cols={61}
                    rows={6}
                  />
                </div>
                <button
                  type="submit"
                  className="btn mt-4 bg-[#059B71] text-[16px]"
                >
                  Submit
                </button>
              </form>
            </div>
            <div>
              <h1 className="mt-10 text-2xl font-medium text-[#202124]">
                Ratings and reviews
              </h1>
              <div>
                {singleApp &&
                  singleApp.reviews.map((item, index) => (
                    <div className="mt-5" key={index}>
                      <p className="text-[#202124] font-medium">{item.user}</p>
                      <p className="flex gap-2 items-center ">
                        <span className="text-gray-500 font-medium">
                          {item.rating}
                        </span>
                        <span className="text-yellow-400">
                          <FaStar />
                        </span>
                      </p>
                      <p className="text-gray-500 font-medium">
                        {item.comment}
                      </p>
                    </div>
                  ))}
              </div>
              {submitted && (
                <div className="mt-5">
                  <p className="text-[#202124] font-medium">name</p>
                  <p className="flex gap-2 items-center ">
                    <span className="text-gray-500 font-medium">{rating}</span>
                    <span className="text-yellow-400">
                      <FaStar />
                    </span>
                  </p>
                  <p className="text-gray-500 font-medium">{feedback}</p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
      <ToastContainer />
    </div>
  );
};

export default Details;
