import { Route, Routes } from "react-router";
import Homepage from "../pages/homepage/index";
import Errorpage from "../pages/errorpage/Errorpage";

export default function Routing() {
    return (
        <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="*" element={<Errorpage />} />
        </Routes>
    );
}