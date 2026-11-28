import getUser from "../../../services/getUser";

export default async function Page({ params }) {

    const users = await getUser();

    const { user } = await params;

    const userData = users.find(
        (item) => item.id === Number(user)
    );

    if (!userData) {
        return <h2>User not found!</h2>;
    }

    return (
        <div>
         

            <h4>id: {userData.id}</h4>
            <h4>name: {userData.name}</h4>
        </div>
    );
}



export async function generateStaticParams() {
    const users = await getUser();

    return users.map((user) => ({
        user: user.id.toString(),
    }));
}