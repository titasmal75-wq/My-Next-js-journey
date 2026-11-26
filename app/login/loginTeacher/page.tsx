
'use client';

import { useRouter } from 'next/navigation';

export default function About() {
    const router = useRouter();

    return (
        <div>
            <h1>loginTeacher </h1>

            <button onClick={() => router.push('/login')}>
                Go to login
            </button>
        </div>
    );
}