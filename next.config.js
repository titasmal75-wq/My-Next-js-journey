/** @type {import('next').NextConfig} */

const NextConfig = {
    async redirects() {
        return [
            {
                source: '/user',
                destination: '/',
                permanent: false,
            },
            {
                source: '/admin',
                destination: '/',
                permanent: true,
            },
        ];
    },
};

module.exports = NextConfig;