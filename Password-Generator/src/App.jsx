import { useCallback, useState } from "react"

const App = () => {
  const [length, setLength] = useState(8)
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  function passGenerator(){
    let pass = ""
    let str  = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numbersAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+[]{}.,<>~`|"
    for (let i = 1; i <length; i++){
      let char  = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }
  const passCall = useCallback(passGenerator,
    [length,numbersAllowed,charAllowed,setPassword]
  )

  return (
    <div>
      
    </div>
  )
}

export default App
