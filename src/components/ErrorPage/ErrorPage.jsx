import React from "react";

const ErrorPage = () => {
  return (
    <div>
      <div className="bg-gray-300 h-screen">
        <div>
          <h1 className="text-center mt-28">Page Not Available</h1>
          <div className="flex justify-center mt-5">
            <Link to={"/"}>
              <button className="btn btn-outline">Home</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
