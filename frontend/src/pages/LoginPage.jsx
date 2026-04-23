// import { useState } from "react";
// import { ArrowLeft, Eye, EyeOff } from "lucide-react";
// import { useLocation, useNavigate } from "react-router-dom";
// import logo from "../assets/AI LOGO (2)-u1gEnSKq.png";
// import { hasRegisteredUser, signInUser } from "../data/appCore";

// export default function LoginPage() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const redirectTo =
//     typeof location.state?.redirectTo === "string" && location.state.redirectTo
//       ? location.state.redirectTo
//       : "/";

//   const [formData, setFormData] = useState(() => ({
//     email: typeof location.state?.identifier === "string" ? location.state.identifier : "",
//     password: "",
//   }));
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [infoMessage] = useState(() =>
//     typeof location.state?.infoMessage === "string" ? location.state.infoMessage : ""
//   );

//   const handleChange = (key, value) => {
//     setFormData((current) => ({
//       ...current,
//       [key]: value,
//     }));
//     setError("");
//   };

//   const handleSignIn = () => {
//     const email = formData.email.trim();
//     const password = formData.password;

//     if (!email || !password) {
//       setError("Enter your email and password to continue.");
//       return;
//     }

//     if (!hasRegisteredUser()) {
//       setError("Create an account first.");
//       return;
//     }

//     const result = signInUser({ email, password });

//     if (!result.ok) {
//       setError(result.message);
//       return;
//     }

//     navigate(redirectTo, { replace: true });
//   };

//   return (
//     <main className="min-h-[calc(100vh-180px)] bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[430px]">
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 transition hover:text-slate-900"
//         >
//           <ArrowLeft size={16} />
//           Back
//         </button>

//         <section className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
//           <div className="border-b border-slate-100 px-7 py-6 text-center">
//             <img src={logo} alt="Arcot" className="mx-auto h-16 w-auto object-contain" />
//           </div>

//           <div className="px-7 py-7 sm:px-8">
//             <div className="space-y-5">
//               <div>
//                 <h1 className="text-[28px] font-semibold text-slate-900">Sign In</h1>
//                 <p className="mt-1 text-[14px] text-slate-500">
//                   Sign in with the account you created on this device.
//                 </p>
//               </div>

//               <div>
//                 <label className="mb-2 block text-[13px] font-medium text-slate-700">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   value={formData.email}
//                   onChange={(event) => handleChange("email", event.target.value)}
//                   placeholder="Enter your email"
//                   className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-[13px] font-medium text-slate-700">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={formData.password}
//                     onChange={(event) => handleChange("password", event.target.value)}
//                     placeholder="Enter your password"
//                     className="h-12 w-full rounded-[12px] border border-slate-300 px-4 pr-12 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((current) => !current)}
//                     className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-slate-500 transition hover:text-slate-700"
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//               </div>

//               {error ? (
//                 <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
//                   {error}
//                 </p>
//               ) : null}

//               {!error && infoMessage ? (
//                 <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
//                   {infoMessage}
//                 </p>
//               ) : null}

//               <button
//                 type="button"
//                 onClick={handleSignIn}
//                 className="h-11 w-full rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white transition hover:bg-[#000000]"
//               >
//                 Sign In
//               </button>

//               <div className="flex items-center gap-3 text-[12px] text-slate-400">
//                 <span className="h-px flex-1 bg-slate-200" />
//                 New to Arcot?
//                 <span className="h-px flex-1 bg-slate-200" />
//               </div>

//               <button
//                 type="button"
//                 onClick={() => navigate("/register", { state: { redirectTo: "/" } })}
//                 className="h-11 w-full rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
//               >
//                 Create your Arcot account
//               </button>
//             </div>

//             <p className="mt-6 text-center text-[12px] text-slate-400">
//               Frontend-only demo sign in. Replace this with your backend auth API later.
//             </p>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }



// import { useState } from "react";
import { useState, useEffect } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/AI LOGO (2)-u1gEnSKq.png";



export default function LoginPage() {
  
  const navigate = useNavigate();
  const location = useLocation();
//   useEffect(() => {
//   const user = localStorage.getItem("loggedInUser");
//   if (user) {
//     navigate("/", { replace: true });
//   }
// }, []);
  const redirectTo =
    typeof location.state?.redirectTo === "string" && location.state.redirectTo
      ? location.state.redirectTo
      : "/";

  const [formData, setFormData] = useState(() => ({
    // email: typeof location.state?.identifier === "string" ? location.state.identifier : "",
      email: "",
    password: "",
  }));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage] = useState(() =>
    typeof location.state?.infoMessage === "string" ? location.state.infoMessage : ""
  );

  const handleChange = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value,
    }));
    setError("");
  };

 
const handleSignIn = () => {
  const email = formData.email.trim();   // ✅ ADD THIS
  const password = formData.password;    // ✅ ADD THIS

  if (!email || !password) {
    setError("Enter your email and password to continue.");
    return;
  }
  console.log("EMAIL:", email);
console.log("PASSWORD:", password);

  fetch("http://127.0.0.1:8000/api/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        setError(data.error);
      } else {
        // localStorage.setItem("loggedInUser", JSON.stringify(data.user));
        localStorage.setItem("user_id", data.user.id);
localStorage.setItem("user_email", data.user.email);
localStorage.setItem("user_name", data.user.name);
// 👉 ADD THIS ONLY
// fetch(`http://127.0.0.1:8000/api/cart-items/?user_id=${data.user.id}`)
//   .then(res => res.json())
//   .then(data => console.log("USER CART:", data));



  // window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new Event("LOGIN_SUCCESS"));

        alert("Login successful");
        // navigate(redirectTo || "/");
        navigate("/", { replace: true });
      }
    })
    .catch(() => {
      setError("Something went wrong");
    });
};
  return (
    <main className="min-h-[calc(100vh-180px)] bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[430px]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <section className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          <div className="border-b border-slate-100 px-7 py-6 text-center">
            <img src={logo} alt="Arcot" className="mx-auto h-16 w-auto object-contain" />
          </div>

          <div className="px-7 py-7 sm:px-8">
            <div className="space-y-5">
              <div>
                <h1 className="text-[28px] font-semibold text-slate-900">Sign In</h1>
                <p className="mt-1 text-[14px] text-slate-500">
                  Sign in with the account you created on this device.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="Enter your email"
                  className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(event) => handleChange("password", event.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-[12px] border border-slate-300 px-4 pr-12 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-slate-500 transition hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error ? (
                <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                  {error}
                </p>
              ) : null}

              {!error && infoMessage ? (
                <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                  {infoMessage}
                </p>
              ) : null}

              <button
                type="button"
                onClick={handleSignIn}
                className="h-11 w-full rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white transition hover:bg-[#000000]"
              >
                Sign In
              </button>

              <div className="flex items-center gap-3 text-[12px] text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                New to Arcot?
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => navigate("/register", { state: { redirectTo: "/" } })}
                className="h-11 w-full rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Create your Arcot account
              </button>
            </div>

            <p className="mt-6 text-center text-[12px] text-slate-400">
              Frontend-only demo sign in. Replace this with your backend auth API later.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}