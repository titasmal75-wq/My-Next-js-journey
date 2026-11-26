async function userList() {
    let data = await fetch("https://dummyjson.com/users");
    data = data.json();

    return data;
}


export default function Page(){

    let users = await userList();
    console.log(users);
    return(
        <div>
            <h1>User Name List</h1>
            {
                users.map((item) =>{


                    <div><h1>User Name : {item.firstName}</h1></div>
                })
            }
        </div>
    )
}
