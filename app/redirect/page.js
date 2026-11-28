import { redirect } from 'next/navigation';


export default function Page(){
    redirect("/");
    return(
        <>

        <h1>
            hello sir
        </h1>
        
        </>
    )
}