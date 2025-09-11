import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoutes from './components/auth/ProtectedRoutes';
import { LayoutLoader } from './components/layout/Loaders';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Chat = lazy(() => import('./pages/Chat'));
const Groups = lazy(() => import('./pages/Groups'));
const NotFound = lazy(() => import('./pages/NotFound'));

const user = true;

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Suspense fallback={<LayoutLoader />}>

          <Routes>
            <Route
              path='/login'
              element={
                <ProtectedRoutes user={!user} redirect='/'>
                  <Login />
                </ProtectedRoutes>
              } />

            <Route
              path='/'
              element={
                <ProtectedRoutes user={user}>
                  <Home />
                </ProtectedRoutes>
              }
            />

            <Route path='/chat/:chatId' element={<Chat />} />
            <Route path='/groups' element={<Groups />} />
            <Route path='*' element={<NotFound />} />
          </Routes>

        </Suspense>
      </BrowserRouter>
    </div>
  );
};

export default App;
