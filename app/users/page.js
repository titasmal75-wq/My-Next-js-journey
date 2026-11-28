import getUser from "../../services/getUser"
import Link from "next/link";

export default async function Page(){

    const users = await getUser();
    return(
        <div>
            <h1>
                User List :
            </h1>

            {
                users.map((item) => (
                    <h2 key={item.id}>
                        <Link href={`/users/${item.id}`}>
                        {item.name}
                        </Link>
                    </h2>
                ))
            }
        </div>
    )
}