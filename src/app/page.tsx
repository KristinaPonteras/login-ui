export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* MAIN CONTENT */}
      <div className="flex flex-col lg:flex-row flex-1">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 py-10 relative text-center">

          <img
            src="/img/iglogo.png"
            className="w-14 sm:w-16 lg:w-20 h-14 sm:h-16 lg:h-20 mx-auto lg:mx-0 lg:absolute lg:top-12 lg:left-14"
            alt="logo"
          />

          <h1 className="text-[clamp(1.2rem,2.2vw,1.9rem)] font-semibold max-w-md leading-relaxed mt-19 lg:mt-10">
            See everyday moments from your{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              close friends
            </span>.
          </h1>

          <img
            src="/img/pic.png"
            className="w-[clamp(14rem,28vw,22rem)] mt-6 max-w-full"
            alt="preview"
          />
        </div>

        {/* DIVIDER */}
        <div className="hidden lg:block w-[1px] bg-gray-300"></div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 lg:px-16 py-10">

          {/* LOGIN BOX */}
          <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl flex flex-col space-y-4">

            <p className="text-lg mt-15 font-semibold text-center lg:text-left mb-6">
              Log into Instagram
            </p>

            {/* INPUT 1 */}
            <div className="relative">
              <input
                type="text"
                placeholder=" "
                className="peer w-full h-15 font-semibold border border-gray-400 bg-gray-50 px-3 pt-5 pb-2 text-xs rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <label className="absolute left-4 top-2 text-gray-400 font-semibold text-xs transition-all 
                peer-placeholder-shown:top-5 
                peer-placeholder-shown:text-[15px] 
                peer-focus:top-2 
                peer-focus:text-xs
                peer-focus:text-blue-500">
                Mobile number, username, or email
              </label>
            </div>

            {/* INPUT 2 */}
            <div className="relative">
              <input
                type="password"
                placeholder=" "
                className="peer w-full h-15 font-semibold border border-gray-400 bg-gray-50 px-3 pt-5 pb-2 text-xs rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <label className="absolute left-4 top-2 text-gray-400 font-semibold text-xs transition-all 
                peer-placeholder-shown:top-5 
                peer-placeholder-shown:text-[15px] 
                peer-focus:top-2 
                peer-focus:text-xs
                peer-focus:text-blue-500">
                Password
              </label>
            </div>

            {/* BUTTONS */}
            <button className="w-full h-11 mt-2 bg-blue-400 hover:bg-blue-600 active:bg-blue-700 text-gray-300 rounded-full font-bold transition">
              Log In
            </button>

            <p className="text-s font-sans text-center font-bold cursor-pointer text-black hover:bg-gray-200 h-11 hover:text-gray-700 px-3 py-2 rounded-full transition">
              Forgot password?
            </p>

            <button className="w-full h-11 mt-10 flex items-center justify-center gap-2 border border-gray-400 bg-white hover:bg-gray-200 active:bg-gray-300 text-s font-sans rounded-full font-bold transition">
              <img src="/img/communication.png" className="w-4 h-4" />
              Log in with Facebook
            </button>

            <button className="w-full h-11 border border-blue-400 bg-white hover:bg-blue-100 active:bg-blue-200 rounded-full text-blue-500 text-s font-sans font-bold transition">
              Create new account
            </button>

            {/* META */}
            <div className="flex items-center justify-center mt-3">
              <img
                src="/meta-logo-facebook-svgrepo-com.svg"
                className="h-6 w-auto"
                alt="Meta logo"
              />
              <span className="text-s font-sans font-bold">Meta</span>
            </div>

          </div>
        </div>
      </div>

      <footer className="w-full flex flex-col items-center justify-center text-center py-6 border-t border-gray-300">

        {/* LINKS */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-3">
          <span className="hover:underline cursor-pointer">Meta</span>
          <span className="hover:underline cursor-pointer">About</span>
          <span className="hover:underline cursor-pointer">Blog</span>
          <span className="hover:underline cursor-pointer">Jobs</span>
          <span className="hover:underline cursor-pointer">Help</span>
          <span className="hover:underline cursor-pointer">API</span>
          <span className="hover:underline cursor-pointer">Privacy</span>
          <span className="hover:underline cursor-pointer">Terms</span>
          <span className="hover:underline cursor-pointer">Locations</span>
          <span className="hover:underline cursor-pointer">Instagram Lite</span>
          <span className="hover:underline cursor-pointer">Meta AI</span>
          <span className="hover:underline cursor-pointer">Threads</span>
          <span className="hover:underline cursor-pointer">Contact Uploading & Non-Users</span>
          <span className="hover:underline cursor-pointer">Meta Verified</span>
        </div>

        {/* LANGUAGE + COPYRIGHT */}
        <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
          <span className="hover:underline cursor-pointer">English ⌵</span>
          <p>© 2026 Instagram from Meta</p>
        </div>

      </footer>

    </div>

  );
}
