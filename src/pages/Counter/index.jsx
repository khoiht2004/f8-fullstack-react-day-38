import { memo, useCallback, useState } from "react";
import PropTypes from "prop-types";

const CounterA = memo(({ value, onIncrease }) => {
    console.log("Render count A");
    return (
        <div>
            <button className="border-2 rounded-3xl p-1.5 cursor-pointer"
                onClick={onIncrease}>Increase Count A</button>
            <h2 >Count A is {value}</h2>
        </div>
    )
})
CounterA.prototype = {
    value: PropTypes.number,
    onIncrease: PropTypes.func
}


const CounterB = memo(({ value, onIncrease }) => {
    console.log("Render count B");

    return (
        <div>
            <button className="border-2 rounded-3xl p-1.5"
                onClick={onIncrease}>Increase Count B</button>
            <h2>Count b is {value}</h2>
        </div>
    )
})

CounterB.prototype = {
    value: PropTypes.number,
    onIncrease: PropTypes.func
}

function Counter() {
    const [countA, setCountA] = useState(0);
    const [countB, setCountB] = useState(0);

    const handleCountA = useCallback(() => {
        setCountA((prevState) => prevState + 1)
    }, [])

    const handleCountB = useCallback(() => {
        setCountB((prevState) => prevState + 1)
    }, [])

    return (
        <div className="p-5 flex justify-center gap-5">
            <CounterA value={countA} onIncrease={handleCountA} />
            <CounterB value={countB} onIncrease={handleCountB} />
        </div>
    )
}

export default Counter;