import { use } from "react";
import { AuthContext } from "../../context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import { Helmet } from "react-helmet";

const Profile = () => {
  const { user, updateUser } = use(AuthContext);

  function handleUpdate(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    console.log(name, photo);
    updateUser({ displayName: name, photoURL: photo })
      .then((result) => {
        console.log(result);
        toast("User created");
      })
      .catch((error) => {
        console.log(error.message);
      });
  }

  return (
    <div>
        <Helmet>
                    <meta charSet="utf-8" />
                    <title>Profile</title>
                    <link rel="canonical" href="http://mysite.com/example" />
                </Helmet>
      <div className="hero mt-20">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <p>
              <span className="text-[16px] font-medium">Name: </span>
              <span className="text-gray-800">{user?.displayName}</span>{" "}
            </p>
            <p>
              <span className="text-[16px] font-medium">Email: </span>
              <span className="text-gray-800">{user?.email}</span>{" "}
            </p>
            <p>
              <span className="text-[16px] font-medium">PhotoURL: </span>
              <span className="text-gray-800">{user?.photoURL}</span>{" "}
            </p>
          </div>
          <div className="card bg-base-100 w-[330px] shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleUpdate} className="fieldset">
                <label className="label">Name</label>
                <input
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Name"
                />
                <label className="label">PhotoURL</label>
                <input
                  name="photo"
                  type="text"
                  className="input"
                  placeholder="PhotoUrl"
                />
                <button className="btn bg-[#01875F] text-white mt-4">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Profile;
