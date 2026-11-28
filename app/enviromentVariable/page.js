export default function Home(){
    return process.env.NODE_ENV === 'development' ?
        <h1>You are in development mode</h1>
        : <h1>
        you are in Production mode
        </h1>
}