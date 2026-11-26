
'use client';

import { useRouter } from 'next/navigation';

export default function About() {
    const router = useRouter();

    return (
        <div>

            <title>ABout my PAge</title>
            <h1>About Page</h1>

            <button onClick={() => router.push('/')}>
                Go to Home
            </button>
        </div>
    );
}