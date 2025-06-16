import React from 'react'

const Burger = () => {
    const dislaySideBar = (event) => {
        const target = event.currentTarget.firstChild
        const sideBar = document.getElementById("sideBar")
        if (target && sideBar)
            if (target.classList.contains("active")) {
                target.classList.replace("active", "notActive")
                sideBar.classList.replace("active", "notActive")
            }
            else {
                target.classList.replace("notActive", "active")
                sideBar.classList.replace("notActive", "active")
            }
    }
    return (
        <div onClick={dislaySideBar} className='h-6 w-8 cursor-pointer flex items-center justify-center'>
            <div className='burger notActive'></div>
        </div>
    )
}

export default Burger