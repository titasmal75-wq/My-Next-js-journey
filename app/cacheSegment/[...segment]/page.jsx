
export default async function Segment({ params }) {

    const { segment } = await params;

    return (
        <div>
            <h1>Hello sir........!</h1>

            <h1>Name: {segment[0]}</h1>
            <h1>Roll: {segment[1]}</h1>
            <h1>Status: {segment[2]}</h1>
        </div>
    );
}
