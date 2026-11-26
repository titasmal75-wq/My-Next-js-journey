
'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import custom from './custom.module.css';
import Image from "next/image";
import Profile from '../public/vercel.svg';

const User = () => {
    const [name, setName] = useState("name");

    return (
        <div>
            <h1>{name}</h1>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
        </div>
    );
};

export default function HomeClient() {
    const [color, setColor] = useState({
        backgroundColor: "green"
    });

    const router = useRouter();

    return (
        <main>
            <User />
            <User />

            <button onClick={() => router.push('/about')}>
                Go to About
            </button>

            <br />

            <button onClick={() => router.push('/studentList')}>
                Go to Student List
            </button>

            <br />

            <button onClick={() => router.push('/cacheSegment')}>
                Go to Cache Segment
            </button>

            <h1>CSS CLASS 1</h1>

            <h2 className={custom.main}>
                CSS CLASS 2
            </h2>

            <h3 style={color}>
                CLASS 3
            </h3>

            <button
                onClick={() => setColor({
                    backgroundColor: "maroon"
                })}
            >
                Change Color
            </button>

            <Image
                src="/vercel.svg"
                alt="Vercel Logo"
                width={40}
                height={40}
            />

            <Image
                src={Profile}
                alt="Profile"
                width={200}
                height={200}
            />

            <h1 style={{ fontFamily: "sans-serif", width: 800 }}>
                THIS is font
            </h1>
        </main>
    );
}
