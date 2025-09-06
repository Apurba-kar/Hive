import Google from "./Google";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { handleSignup } from "../../api/auth";
function Signup() {
  const { handleSubmit, register } = useForm();
  const navigate = useNavigate();
  const {
    mutate: signupMutate,
    isPending,
    data,
  } = useMutation({
    mutationFn: handleSignup,
    onSuccess: () => {
      alert("success");
      navigate("/chat", { replace: true });
    },
    onError: (err) => {
      alert(err.message);
    },
  });

  const onSubmit = (data) => signupMutate(data);

  return (
    <div className="w-screen h-[100vh] bg-[#333] flex overflow-hidden">
      {/* Left side  */}
      <div className="w-full lg:w-1/2 h-full px-10 sm:px-22 py-10 ">
        <div className="h-full w-full  flex flex-col justify-center items-center ">
          <div className="flex justify-center">
            <img src="/logo.svg" alt="" className="h-12" />
            <h1
              className="text-5xl text-white logo"
              style={{
                fontWeight: "300",
                letterSpacing: "0px",
              }}
            >
              HivE
            </h1>
          </div>
          <form
            className="w-full max-w-md space-y-3 mt-6 bg-green-0 flex flex-col items-center justify-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <input
              type="text"
              name="username"
              placeholder="Username"
              id="username"
              {...register("username")}
              className="bg-[#4a4a4a] border-2 border-[#444] rounded-xl px-4 py-2 text-lg w-full max-w-sm text-white outline-none "
              disabled={isPending}
            />

            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email"
              {...register("email")}
              className="bg-[#4a4a4a] border-2 border-[#444] rounded-xl px-4 py-2 text-lg w-full max-w-sm text-white outline-none "
              disabled={isPending}
            />

            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              {...register("password")}
              className="bg-[#4a4a4a] border-2 border-[#444] rounded-xl px-4 py-2 text-lg w-full max-w-sm text-white outline-none "
              disabled={isPending}
            />

            <input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              placeholder="Confirm Password"
              {...register("passwordConfirm")}
              className="bg-[#4a4a4a] border-2 border-[#444] rounded-xl px-4 py-2 text-lg w-full max-w-sm text-white outline-none "
              disabled={isPending}
            />
            <button
              type="submit"
              className="bg-orange-400 hover:bg-orange-500 py-2 text-lg w-full max-w-sm text-white rounded-xl cursor-pointer duration-300 duration-all"
              disabled={isPending}
            >
              {isPending ? "Signing up..." : "Sign up"}
            </button>
          </form>
          <div className="w-full max-w-sm flex items-center my-4">
            <div className="flex-grow h-px bg-orange-400" />
            <span className="px-3 text-sm text-orange-400">Or</span>
            <div className="flex-grow h-px bg-orange-400" />
          </div>
          <Google />
          <div className="text-white/60 w-sm text-lg text-center mt-3">
            already have an account?{" "}
            <Link to="/login" className="text-orange-400 hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </div>

      {/* Right side  */}
      <div className="flex-1 lg:block hidden py-10 lg:pl-0 xl:pl-22 pr-10">
        <div className="w-full h-full rounded-3xl   flex flex-col overflow-hidden relative">
          <div
            className="loginBox w-full absolute top-0 left-0 h-full"
            style={{
              zIndex: 0,
            }}
          ></div>
          <div
            className={`h-full w-full z-10 absolute top-0 left-0 bg-black/10`}
          ></div>
          <div className="flex-1 z-10 overflow-hidden flex justify-center items-center  ">
            <img src="/extraction.png" className="h-100/100" alt="" />{" "}
          </div>
          <div className="pb-6  text-center text-5xl text-white/60 z-10">
            <span className="text-orange-500/80">One search</span> across every{" "}
            <br />
            tool your team uses
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
