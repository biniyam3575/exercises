import React, { useContext, useEffect, useState } from 'react'
import { myContext } from './MyProvider';

const EvenCounter = () => {
    const {count} = useContext(myContext)
    
  const [evenCount, setEvenCount] = useState(0);

  useEffect(() => {
    if(count % 2 === 0) setEvenCount(count);
  }, [count]);

  return (
    <div className="display-box">
      <div className="label">Last Even</div>
      <div className="value even-highlight">{evenCount}</div> 
    </div>
  )
}

export default EvenCounter