
import Link from "next/link";

export default function StudentList() {

    const arr = ['aman', 'Titas', 'Arayanak'];

    return (
        <div>
            <h1>Students Name:</h1>

            {
                arr.map((student, index) => (
                    <div key={index}>
                        <Link href={`/studentList/${student}`}>
                            {student}
                        </Link>
                    </div>
                ))
            }
        </div>
    );
}
