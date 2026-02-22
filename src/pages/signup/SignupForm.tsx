import React, { useState } from "react";
import { API_ENDPOINT } from "../../config/constants";
import { useNavigate } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";

const SignupForm: React.FC = () => {
  type Inputs = {
    organisationName: string;
    userName: string;
    userEmail: string;
    userPassword: string;
  };

  const [errorMessage, setErrorMessage] = useState("");
  const { register, handleSubmit } = useForm<Inputs>();
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const { organisationName, userName, userEmail, userPassword } = data;
    try {
      const response = await fetch(`${API_ENDPOINT}/organisations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: organisationName,
          user_name: userName,
          email: userEmail,
          password: userPassword,
        }),
      });

      if (!response.ok) {
        setErrorMessage("Sign-up failed. Please try again.");
        return;
      }

      const responseData = await response.json();
      localStorage.setItem("authToken", responseData.token);
      localStorage.setItem("userData", JSON.stringify(responseData.user));
      setErrorMessage("");
      navigate("/account");
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again.");
    }
  };

  const handleSignin = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    navigate("/signin");
  };

  return (
    <>
      {errorMessage && (
        <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Organisation Name:
          </label>
          <input
            type="text"
            id="organisationName"
            {...register("organisationName", { required: true })}
            className="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mt-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Your Name:
          </label>
          <input
            type="text"
            id="userName"
            {...register("userName", { required: true })}
            className="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mt-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Email:
          </label>
          <input
            type="email"
            id="userEmail"
            {...register("userEmail", { required: true })}
            className="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mt-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Password:
          </label>
          <input
            type="password"
            id="userPassword"
            {...register("userPassword", { required: true })}
            className="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md focus:outline-none mt-6"
        >
          Sign up
        </button>
        <button
          type="button"
          onClick={handleSignin}
          className="w-full text-center text-sm text-gray-500 hover:text-gray-700 mt-3"
        >
          Already have an account?
        </button>
      </form>
    </>
  );
};

export default SignupForm;
