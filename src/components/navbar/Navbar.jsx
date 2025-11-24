import { useRef } from 'react'

function Navbar(){

  const inputRef=useRef(null);
  console.log(inputRef);
  
  const focusInput = () =>{
    inputRef.current.focus()
    alert
  }

  return(
    <div>
      <h2>Input ref</h2>
      <input ref={inputRef} type="text" placeholder='Biror nima qoshing' />
      <br />
      <br />
      <button onClick={focusInput}>Send</button>
      
    </div>
  )
}
export default Navbar