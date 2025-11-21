import { useEffect, useState } from "react"

function CountDown() {
    const [count, setCountDown] = useState(10);

    useEffect(() => {
        if (count === 0) return;
        console.log("Mount");

        const time = setInterval(() => {
            setCountDown(prev => prev - 1)
        }, 1000);

        return (
            () => {
                console.log("Unmount");
                clearInterval(time)
            }
        )
    }, [count])

    const handleReset = () => {
        setCountDown(10);
    };

    return (
        <>
            <button
                className="border-2 rounded-2xl py-1.5 px-4 cursor-pointer"
                onClick={handleReset}
            >Reset</button >
            <h2>Count is {count}</h2>
        </>
    )
}

export default CountDown