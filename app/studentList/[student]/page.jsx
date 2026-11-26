
import { Suspense } from "react";

async function StudentDetails({ params }) {

    const { student } = await params;

    return (
        <>
            <h1>Student Name: {student}</h1>
        </>
    );
}

export default function Page({ params }) {
    return (
        <Suspense fallback={<h1>Loading student...</h1>}>
            <StudentDetails params={params} />
        </Suspense>
    );
}
