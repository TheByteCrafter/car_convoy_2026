import React from "react"
const LandingPage = () => {

    const [count, setCount] = React.useState(0)

    const [text, setText] = React.useState("")
    const [showText, setShowText] = React.useState(false)

    const handleClick = () => {

        setCount(count + 1)

        setText(`You have clicked ${count} times`)
        setShowText(true)
        //alert("Button clicked")
    }

    return (
        <>
            <h1 className="text-red-500 text-6xl text-center justify-center items-center">Hello from landing page</h1>

            {showText ? <p className="text-blue-500 text-4xl text-center">{text}</p> : <p>Click the button to see the text</p>}

            <div className='flex justify-center items-center'>

                <button onClick={handleClick} className="bg-blue-500 text-white px-4 py-2 flex justify-center items-center rounded">Click Me</button>
            </div>
        </>
    )

}

export default LandingPage
