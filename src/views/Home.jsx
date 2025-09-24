import { useLoaderData } from "react-router-dom";
import Card from "../components/Card";

export default function Home() {

    const users = useLoaderData();
    console.log(users);


  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">🏠 Benvenuto nella Home</h2>
    <main className="grid grid-cols-5 my-5 gap-4">
        <section className="col-span-5">
        <h1 className="font-extrabold text-3xl text-center mb-4">
        I nostri Utenti
        </h1>

        {
            users.map((user)=>{
                return(
                <section key = {user.id}>
                   <Card user={user}/>
                </section>
                )
            })
        }
        </section> 
    </main>
    </div>
  );
}
