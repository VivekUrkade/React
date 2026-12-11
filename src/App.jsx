import React, { lazy,Suspense, useEffect, useEffectEvent, useState } from 'react'
import {Link, Routes, Route} from 'react-router-dom'
import Home from './Home'
// const LazyAbout = lazy(()=>import('./About'))
import User from './User'
import Profile from './USE-Effect/Profile'
import DebounceThrottle from './DebounceThrottle/DebounceThrottle'
const LazyComponent = lazy(()=>import('./LazyandSuspens/lazy'))
import ReactWindow from './React_Window_Virtualized/ReactWindow'
import VirtualList from './React_Window_Virtualized/VirtualList'
import ShowUser from './ShowUser'
import { getUser } from './Redux/UserSlice'
import {useDispatch, useSelector} from 'react-redux'



const App = () => {

  const [count, setCount] = useState(0)

  let dispatch = useDispatch()
  let {user} = useSelector((state)=>state.users)
 

  function handleUser (){
    dispatch(getUser())
  }


  useEffect(()=>{
 console.log(user)
  },[user])

  return (
    <>

     <button onClick={handleUser}>Click</button>
     <button onClick={()=>setCount(count + 1)}>Counter</button>
    <span>{count}</span>
   <div style={{display:'flex', justifyContent:'center',
    alignItems:'center',gap:'10px', flexWrap:'wrap'
   }}>
     {
      user.map((user)=>{
          
        return(
          <div style={{height:'200px', width:'150px',border:'2px solid black'}}>
            
            <img src={user.avatar_url} alt=""  style={{height:"100%", width:'100%', objectFit:'cover'}}/>
            
           </div>
        )
      })
    }
   </div>
   
  
   
    </>
  )
}

export default App