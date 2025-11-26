import React from 'react'
import Home from '../Component/Home/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import View from '../Component/View/View'
import Update from '../Component/Update/Update'

const Router = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    < Route path="/" element={<Home></Home>} />
                    < Route path="/users/view/:id" element={<View></View>} />
                    < Route path="/users/update/:id" element={<Update></Update>} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default Router



