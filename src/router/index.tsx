import { createBrowserRouter } from 'react-router-dom';
import { BoardPage } from '../pages/board';

const routes = [
    {
        path: '/',
        element: <div>home</div>,
    },
    {
        path: 'board',
        element: <BoardPage />,
    },
];

export const router = createBrowserRouter(routes);
