import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLoaderData } from "react-router-dom";
import UserContext from "../contexts/UserContext"; 

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
   const {user, sing_in} = useContext(UserContext);

  const print_data = (data) => sing_in(data);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      {user && <Navigate to ={'/'}/>}
      <h2 className="text-2xl text-black font-bold mb-4">Register</h2>
      <form
        className="flex flex-col text-black space-y-4"
        onSubmit={handleSubmit(print_data)}
      >
        <input
          {...register("name", { required: "Il nome è obbligatorio" })}
          type="text"
          placeholder="Nome"
          className="border p-2 rounded text-black"
        />
        {errors.name && (
          <p className="text-red-500">{errors.name.message}</p>
        )}

        <input
          {...register("email", { required: "Email obbligatoria" })}
          type="email"
          placeholder="Email"
          className="border p-2 rounded text-black"
        />
        {errors.email && (
          <p className="text-red-500">{errors.email.message}</p>
        )}

        <input
          {...register("password", { required: "Password obbligatoria", minLength: { value: 6, message: "Minimo 6 caratteri" } })}
          type="password"
          placeholder="Password"
          className="border p-2 rounded text-black"
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Registrati
        </button>
      </form>
    </div>
  );
}
