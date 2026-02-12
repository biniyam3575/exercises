import { useContext } from "react"
import { myContext } from "./MyProvider"


const CounterDisplay = () => {
    const {count} = useContext(myContext)
  return (
    <div className="display-box">
        <div className="label">Total Clicks</div>
        <div className="value">{count}</div>
    </div>
  )
}

export default CounterDisplay