import { use } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router";

const Header = () => {
  const { signOutUser, user } = use(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to={"/"}>Apps</NavLink>
              </li>
              <li>
                <NavLink to={"/profile"}>My Profile</NavLink>
              </li>
            </ul>
          </div>
          {user && (
            <a className="btn btn-ghost text-xl">
              <div className="flex items-center">
                <img
                  className="w-10 h-10 bg-white mt-1"
                  src="https://static.vecteezy.com/system/resources/previews/017/395/379/non_2x/google-play-store-mobile-apps-logo-free-png.png"
                  alt=""
                />
                <span className="text-2xl">AppStore</span>
              </div>
            </a>
          )}
          <div className="navbar-center hidden lg:flex mt-2 ">
            <ul className="menu menu-horizontal px-1 gap-5">
              <li>
                <NavLink
                  to={"/"}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 rounded-none text-[#01875F] font-semibold text-[15px]"
                      : "font-semibold text-[15px] text-gray-600"
                  }
                >
                  Apps
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/profile"}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 rounded-none text-[#01875F] font-semibold text-[15px]"
                      : "font-semibold text-[15px] text-gray-600"
                  }
                >
                  My Profile
                </NavLink>
              </li>
               <li>
                <NavLink
                  to={"/blog"}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 rounded-none text-[#01875F] font-semibold text-[15px]"
                      : "font-semibold text-[15px] text-gray-600"
                  }
                >
               Beta
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="navbar-end pr-5">
          {user ? (
            <div>
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar mr-4 tooltip tooltip-left"
                data-tip={user?.displayName}
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={user?.photoURL}
                  />
                </div>
              </div>
              <Link
                to="/register"
                onClick={() => {
                  signOutUser();
                  navigate("/login");
                }}
                className="btn btn-outline btn-primary text-[#01875F] border-[#01875F] border-2 text-[15px] hover:bg-white"
              >
                Logout
              </Link>
            </div>
          ) : (
            <Link to="/login" className="btn">
              <button className="btn btn-outline btn-primary text-[#01875F] border-[#01875F] border-2 text-[15px] hover:bg-white">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
