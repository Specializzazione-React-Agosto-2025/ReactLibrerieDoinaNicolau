import { useForm } from "react-hook-form"


export default function Register() {
  const { register, handleSubmit } = useForm()
  const print_data = (data) => console.log(data)

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl text-black font-bold mb-4">Register</h2>
      <form className="flex flex-col text-black space-y-4" onSubmit={handleSubmit(print_data)}>
        <input {...register("name", { required: "Il nome è obbligatorio" })} type="text" placeholder="Nome" className="border p-2 rounded text-black"/>
        <input {...register("email",  { required: "Email obbligatoria" })} type="email" placeholder="Email" className="border p-2 rounded
        text-black"/>
        <input {...register("password",  { required: "Password obbligatoria", minLength: 6 })} type="password" placeholder="Password" className="border p-2 rounded text-black"/>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Registrati
        </button>
      </form>
    </div>
  );
}
