export default function Home() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-white px-6 md:px-16 relative">

        <img
          src="/img/iglogo.png"
          className="absolute top-6 md:top-12 left-6 md:left-14 w-14 md:w-20 h-14 md:h-20"
          alt="logo"
        />

        <h1 className="text-xl md:text-[30px] font-semibold text-center max-w-md mt-10 md:mt-14 tracking-wider leading-loose">
          See everyday moments from
          <br />
          your&nbsp;
          <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            close friends
          </span>.
        </h1>

        <img
          src="/img/pic.png"
          className="w-60 md:w-85 mt-4"
          alt="preview"
        />
      </div>

      {/* DIVIDER (hidden on mobile) */}
      <div className="hidden md:block w-[1px] bg-gray-300"></div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex flex-col justify-center bg-white px-6 md:px-16 py-10">

        <p className="text-lg mt-14 font-sans md:text-l font-semibold text-black mb-6">
          Log into Instagram
        </p>

        <div className="w-full flex flex-col space-y-4">

          <div className="relative">
            <input
              type="text"
              className="peer w-full h-14 border border-gray-400 bg-gray-50 px-3 pt-5 pb-2 font-sans text-xs rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder=" "
            />
            <label className="absolute left-3 top-2 text-gray-400 text-s transition-all 
      peer-placeholder-shown:top-4 
      peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400 
      peer-focus:top-2 
      peer-focus:text-xs
      peer-focus:text-blue-500">
              Mobile number, username, or email
            </label>
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <input
              type="password"
              className="peer w-full h-14 border border-gray-400 bg-gray-50 px-3 pt-5 pb-2 font-sans text-xs rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder=" "
            />
            <label className="absolute left-3 top-2 text-gray-400 text-sm transition-all 
      peer-placeholder-shown:top-4 
      peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400 
      peer-focus:top-2 
      peer-focus:text-xs
      peer-focus:text-blue-500">
              Password
            </label>
          </div>

          <button className="w-full h-11 mt-2 bg-blue-500 hover:bg-blue-400 active:bg-blue-700 text-gray-400 rounded-full font-bold transition">
            Log In
          </button>

          <p className="text-s font-sans text-center font-bold cursor-pointer text-black hover:bg-gray-200 h-11 hover:text-gray-700 px-3 py-2 rounded-full transition inline-block">
            Forgot password?
          </p>

          <button className="w-full h-11 mt-9 flex items-center justify-center gap-2 border border-gray-400 bg-white hover:bg-gray-200 active:bg-gray-300 text-[16px] rounded-full font-sans font-bold transition">
            <img src="/img/communication.png" className="w-4 h-4" />
            Log in with Facebook
          </button>

          <button className="w-full h-11 border border-blue-400 bg-white hover:bg-blue-200 active:bg-blue-300 rounded-full text-blue-500 text-s font-bold transition">
            Create new account
          </button>

          <div className="flex items-center mt-3 justify-center">
            <img
              src="/meta-logo-facebook-svgrepo-com.svg"
              className="h-5 md:h-5 w-auto"
              alt="Meta logo"
            />
            <span className="text-sm md:text-[17px] font-sans font-bold">
              Meta
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}