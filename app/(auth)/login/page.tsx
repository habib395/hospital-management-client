"use client";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const Login = () => {
  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const fillCredentials = (email: string, password: string) => {
    setValue("email", email);
    setValue("password", password);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (data: any) => {
    try {
      const result = await login(data).unwrap();

      if (result?.accessToken) {
        Cookies.set("token", result.accessToken, { expires: 7 });
        Cookies.set("role", result.user.role, { expires: 7 });

        localStorage.setItem("user", JSON.stringify(result.user));
        toast.success(`Welcome ${result.user.name}!`);

        if (result.user.role === "admin" || result.user.role === "staff") {
          router.push("/admin");
        } else if ((result.user.role === "doctor")) {
          router.push("/doctor");
        }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(
        error.data.message || "Login failed! PLease check credentials"
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 items-center justify-center">
        <div className="flex flex-col justify-center items-center px-8">
          <div className="w-full max-w-md text-center">
            <h2 className="text-3xl font-bold mb-2">Login</h2>
            <p className="text-gray-200 mb-8">
              Welcome Back, Please login to see your dashboard
            </p>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border rounded focus:outline-blue-500"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <span className="text-red-500 text-sm">
                  {errors.email.message as string}
                </span>
              )}

              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border rounded focus:outline-blue-500"
                {...register("password", { required: "Password is required" })}
              />

              <button
                disabled={isLoading}
                className="w-full py-3 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 transition"
              >
                {isLoading ? "Authenticating..." : "Login"}
              </button>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() =>
                    fillCredentials("rafiq@example.com", "987654321")
                  }
                  className="text-xs bg-emerald-600 text-white p-2 rounded"
                >
                  Admin Demo
                </button>
                <button
                  onClick={() => fillCredentials("staff@one.com", "123456789")}
                  className="text-xs bg-emerald-600 text-white p-2 rounded"
                >
                  Staff Demo
                </button>
                <button
                  onClick={() =>
                    fillCredentials("testanother@doctor.com", "123456789")
                  }
                  className="text-xs bg-emerald-600 text-white p-2 rounded"
                >
                  Doctor Demo
                </button>
              </div>
            </form>
          </div>
        </div>
        <div
          className="hidden md:block bg-cover bg-center w-full h-full"
          style={{
            backgroundImage:
              "url('https://i.ibb.co/BHD4QYWd/asian-young-main-group-hospital-professional.jpg')",
          }}
        ></div>
      </div>
    </div>
  );
};

export default Login;
