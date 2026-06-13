import { createBrowserRouter } from "react-router-dom";
import { Board } from "../pages/board";


const routes = [{
    path: '/',
    element: <div>home</div>
}, {
    path: 'board',
    element: <Board />
}]


export const router = createBrowserRouter(routes) 