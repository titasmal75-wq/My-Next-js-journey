async function userList() {
    const response = await fetch("https://dummyjson.com/users");

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    const data = await response.json();
    return data.users;
}


export default async function Page(){
    const users = await userList();

    return(
        <div>
            <h1>User Name List</h1>
            {
                users.map((item) => (
                    <div key={item.id}>
                        <h1>User Name : {item.firstName}</h1>
                    </div>
                ))
            }
        </div>
    )
}
