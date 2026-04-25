import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])
  const [theme, setTheme] = useState('dark')   // NEW STATE

  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task]

    copyTask.push({ title, detail })
    setTask(copyTask)

    setTitle("")
    setDetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  // TOGGLE FUNCTION
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className={`h-screen ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'} lg:flex`}>

      {/* LEFT CONTENT */}
      <form onSubmit={submitHandler} className='flex gap-5 flex-col p-10 lg:w-1/2'>

        <div className='flex justify-between items-center'>
          <h1 className='font-bold text-3xl'>Add Notes</h1>

          {/* THEME BUTTON */}
          <button
            type="button"
            onClick={toggleTheme}
            className='px-4 py-2 rounded-xl bg-gray-300 text-black font-medium'
          >
            {theme === 'dark' ? 'Light Mode ☀️' : 'Dark Mode 🌙'}
          </button>
        </div>

        <input
          type="text"
          placeholder='Enter notes heading'
          className='px-5 w-full font-medium py-2 border-2 rounded-2xl'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder='Enter details'
          className='px-5 py-2 w-full font-medium h-40 border-2 rounded-2xl'
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />

        <button className='bg-amber-200 active:bg-gray-400 w-full font-medium text-black rounded-2xl px-5 py-2'>
          Add notes
        </button>
      </form>

      {/* RIGHT CONTENT */}
      <div className={`p-10 lg:w-1/2 lg:border-l-2 ${theme === 'dark' ? 'border-white' : 'border-black'}`}>
        <h1 className='font-bold text-3xl'>YOUR NOTES</h1>

        <div className='flex flex-wrap h-[90%] items-start justify-start overflow-auto gap-10 mt-10'>
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className='flex flex-col justify-between items-start h-50 w-40 rounded-xl pt-8 pb-4 text-black p-5 bg-cover bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")]'
              >
                <div>
                  <h1 className='leading-tight text-lg font-bold'>{elem.title}</h1>
                  <p className='mt-5 leading-tight font-medium text-gray-600'>{elem.detail}</p>
                </div>

                <button
                  onClick={() => deleteNote(idx)}
                  className='w-full bg-red-500 active:bg-red-700 py-2 text-xs rounded-3xl font-bold text-white'
                >
                  Delete
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App