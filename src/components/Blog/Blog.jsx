import { Helmet } from "react-helmet";

const Blog = () => {
  return (
    <div>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Beta</title>
        <link rel="canonical" href="http://mysite.com/example" />
      </Helmet>
      <div className="hero bg-base-200 my-20">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left w-[600px]">
            <h1 className="text-3xl font-bold">Sign Up! </h1>
            <p className="py-6 text-gray-800">
              Give us your information and become a beta tester today. So that
              you can your hands on promising apps before <br /> anybody else.
            </p>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input type="email" className="input" placeholder="Your Name" />
                <label className="label">Email</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Your Email"
                />
                <button className="btn bg-[#01875F] mt-4 text-white">
                  Submit
                </button>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
