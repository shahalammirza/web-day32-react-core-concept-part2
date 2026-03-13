import { useState } from 'react'

import Counter from './Counter'
import BatsMan from './Batsman'
import Bowlers from './Bowlers'
import Users from './Users'
import Friends from './Friends'

import './App.css'
import { Suspense } from 'react'
import Posts from './Posts'


const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
.then((res) => res.json())

const friendsPromise = async()=>{
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  return res.json();
}

const postsFetch = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}


function App() {

  const postsPromise = postsFetch();


  const FriendsData = friendsPromise()

  function handleClick(){
    alert('clicked 1')
  }

  function handleClick2 (){
    alert('clicked 2')
  }

  const handleClick3 = () =>{
    alert('clicked 3')
  }

  const handleClick5 =(num)=>{
    const newNumber = num + 10;
    alert(newNumber)
  }

  return (
    <>
      <Suspense fallback={<h3>Posts are comming....</h3>}>
        <Posts postsPromise={postsPromise}></Posts>
      </Suspense>

      <Suspense fallback={<h3>Loading...</h3>}>
          <Friends FriendsData={FriendsData}></Friends>
      </Suspense>

      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}

      <Bowlers></Bowlers>
      <BatsMan></BatsMan>
      <Counter></Counter>


      <h1>Vite + react</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me2</button>
      <button onClick={handleClick3}>Click Me3</button>

      <button onClick={()=>{alert('click 4')}}>Click Me4</button>

      <button onClick={() => handleClick5(13)}>Click Me5</button>
    </>
  )
}

export default App
