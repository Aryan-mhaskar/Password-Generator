import { useCallback, useEffect, useRef, useState } from "react"

const App = () => {
  const [length, setLength] = useState(8)
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passref = useRef(null)

  const copyBtn = useCallback(()=>{
  passref.current?.select()
  window.navigator.clipboard.writeText(password)
  },[password])

  function passGenerator() {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numbersAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+[]{}.,<>~`|"
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }
  
  const passCall = useCallback(passGenerator,
    [length, numbersAllowed, charAllowed, setPassword]
  )
  useEffect(() => {
    passCall()
  }, [length, numbersAllowed, charAllowed])


  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-center text-white mb-6">
          Password Generator
        </h1>

        <div className="flex mb-5">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Your password"
            ref={passref}
            className="w-full p-3 rounded-l-lg bg-gray-100 text-gray-900 outline-none"
          />
          <button
          onClick={copyBtn}
           className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700 disabled:opacity-50 active:scale-90">
            Copy
          </button>
        </div>

        {/* Range Slider */}
        <div className="mb-5">
          <div className="flex justify-between text-white mb-2">
            <label>Password Length</label>
            <span>{length}</span>
          </div>

          <input
            type="range"
            min="8"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full cursor-pointer"
          />
        </div>

         {/* Checkboxes */}
        <div className="flex gap-6 text-white">

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={numbersAllowed}
              onChange={() => setNumbersAllowed(!numbersAllowed)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed(!charAllowed)}
            />
            Special Characters
          </label>

        </div>

      </div>

    </div>
  )
}

export default App
