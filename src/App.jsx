import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';

import MainLayout from './layout/MainLayout';
import Movies from './pages/Movies';
import SearchMovies from './pages/SearchMovies';
import Trending from './pages/Trending';
import TvSeries from './pages/TvSeries';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Trending />} />
      <Route path="movies" element={<Movies />} />
      <Route path="tvseries" element={<TvSeries />} />
      <Route path="searchmovies" element={<SearchMovies />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
