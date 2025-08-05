import React from 'react'

const ProtectRoute=({Children}:{Children:React.ReactNode})=>{
    if (localStorage.getItem("token")) {
           return Children;
    }
}

export default ProtectRoute