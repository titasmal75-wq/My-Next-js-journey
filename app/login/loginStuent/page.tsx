
'use client';

import { useRouter } from 'next/navigation';

export default function About() {
    const router = useRouter();

    return (
        <div>
            <h1>About loginStudent</h1>

            <button onClick={() => router.push('/login')}>
                login
            </button>
        </div>
    );
}