export default function  Card({user}){
    return (
        
        <div className="card bg-base-100 image-full w-96 shadow-sm">
            <figure>
                <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{user.name}</h2>
                <p>{user.username}</p>
                <p>{user.email}</p>
            
            </div>
        </div>

    )
}