import { Route, Routes } from "react-router";
import Homepage from "../pages/homepage/index";

export default function Routing() {
    return (
        <Routes>
            <Route path="/" element={<Homepage />} />
        </Routes>
    );
}