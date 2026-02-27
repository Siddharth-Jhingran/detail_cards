import React, { useState } from 'react'

const App = () => {

  const [storedData, setstoredData] = useState(JSON.parse(localStorage.getItem('all-user')) || [])
  const [allUser, setallUser] = useState(storedData)

  const [name, setname] = useState('')
  const [profile, setprofile] = useState('')
  const [role, setrole] = useState('')
  const [description, setdescription] = useState('')



  var submithandler = (e) => {
    e.preventDefault()
    const oldUser = [...allUser, { name, profile, role, description }]
    setallUser(oldUser)
    localStorage.setItem('all-user', JSON.stringify(oldUser))
    console.log(name, profile, role, description)
    
    setname('')
    setprofile('')
    setrole('')
    setdescription('')
  }


  const removeHandler = (index) => {
    const deleteUser = [...allUser]
    deleteUser.splice(index, 1)
    console.log(deleteUser)
    setallUser(deleteUser)
    localStorage.setItem('all-user', JSON.stringify(deleteUser))
  }

  const userCards = allUser.map((user, index) => {
    
    return (
      <div className="card bg-gray-700 text-white m-4  w-[40vw] lg:w-[15vw] mx-auto">
        <div className="profile rounded-full overflow-hidden w-25 h-25 ">
          <img src={user.profile} alt="Profile" />
        </div>
      <h2 className="name text-2xl relative bottom-2">{user.name}</h2>
      <h1 className="email relative top-1">{user.role}</h1>
      <div className="description">{user.description}</div>
      <button className='bg-red-500 text-white h-8 w-24 rounded-lg p-2 ml-4' onClick={(indnex)=>{removeHandler(index)}}>Remove</button>
    </div>  
    )
  })

  return (<>

    <form className='flex flex-wrap gap-4 justify-center' onSubmit={submithandler}>

      <input
        className='rounded-2xl border  border-gray-300 w-[90vw] lg:w-[48vw] h-10 text-white'
        type="text"
        name='name'
        value={name}
        placeholder=' Enter your name.....'
        onChange={(e) => setname(e.target.value)}

      />

      <input
        className='rounded-2xl border border-gray-300 w-[90vw] lg:w-[48vw] h-10 text-white'
        type="text"
        name='profile'
        value={profile}
        placeholder=' Enter your profile URL.....'
        onChange={(e) => setprofile(e.target.value)}

      />

      <input
        className='rounded-2xl border border-gray-300 w-[90vw] lg:w-[48vw] h-10 text-white'
        type="text"
        name='role'
        value={role}
        placeholder=' Enter your role.....'
        onChange={(e) => setrole(e.target.value)}

      />

      <input
        className='rounded-2xl border border-gray-300 w-[90vw] lg:w-[48vw] h-10 text-white'
        type="text"
        name='description'
        value={description}
        placeholder=' Enter your description.....'
        onChange={(e) => setdescription(e.target.value)}

      />
      <button className='bg-blue-500 text-white h-8 w-[97vw] rounded-lg p-2 ml-4'>Submit</button>
    </form>
    <div className="allCards flex flex-wrap">{userCards}</div>

    
  </>

  )
}

export default App