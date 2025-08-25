import AddCreator from './pages/add-creator/AddCreator';
import EditCreator from './pages/edit-creator/EditCreator';
import ViewCreators from './pages/view-creator/ViewCreator';
import NotFound from './pages/not-found/NotFound';
import Home from './pages/home/home';

const routes = [
    {path: '/', element: <Home />},
    {path: 'view', element: <ViewCreators />},
    {path: '/add', element: <AddCreator />},
    { path: '/edit/:id', element: <AddCreator isEdit ={true}/> },
    {path: "*", element: <NotFound /> },
]

export default routes;