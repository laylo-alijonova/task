import { useRef } from 'react'

function Banner(){

  const refDiv = useRef(null)

  const rightPosition = () =>{
    let right = refDiv.current
    right.style.background = "yellowGreen"
    right.style.transform = "translateX(200px)"
  }

  const leftPosition = () => {
    let left = refDiv.current
    left.style.background = "orangeRed"
    left.style.transform = "translate(200px)"
    
  }

  return(
    <div>
      <div ref={refDiv} style={{width:"250px", height:"250px", backgroundColor:"crimson"}}></div>
      <button onClick={rightPosition}>Right</button>
      <button onClick={leftPosition}>Left</button>
    </div>
  )
}

export default Banner
