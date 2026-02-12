import { useContext } from 'react'
import CounterDisplay from './CounterDisplay'
import EvenCounter from './EvenCounter'
import { myContext } from './MyProvider'

const MyCounter = () => {
     
const {count,setCount} = useContext(myContext);

    const incriment = ()=>{
        setCount((count)=>count+1)
    }
  return (
  <div className="counter-card">
    <button onClick={incriment}>Increment</button>
    <CounterDisplay count={count}/>
    <EvenCounter count={count}/>
  </div>
)
}

export default MyCounter