import { useState, useEffect } from 'react';
import axios from 'axios';
import CustomPagination from '../components/CustomPagination';
import MovieCard from '../components/MovieCard';
import Genres from '../components/Genres';
import useGenre from '../hooks/useGenre';

const TvSeries = () => {
  const auth_token = import.meta.env.VITE_TMDB_TOKEN;

  const [tvseries, setTvSeries] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);

  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfPages, setNumberOfPages] = useState();
  const genre = useGenre(selectedGenres);

  const getTvSeries = async () => {
    try {
      const response = await axios.get(
        'https://api.themoviedb.org/3/discover/movie',
        {
          headers: {
            Authorization: `Bearer ${auth_token}`,
            accept: 'application/json',
            // 'Accept-Encoding': 'identity',
          },
          params: {
            page: pageNumber,
            with_genres: genre,
          },
          responseType: 'json',
        }
      );
      // console.log(typeof response.data);

      // setMovies(response.data.results);
      // console.log(response.data);

      const data =
        typeof response.data === 'string'
          ? JSON.parse(response.data)
          : response.data;

      // console.log(data.results);
      setTvSeries(data.results);
      setNumberOfPages(data.total_pages);
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  useEffect(() => {
    getTvSeries();
    //eslint-disable-next-line
  }, [pageNumber, genre]);

  return (
    <div className="pt-24 pb-10 px-4">
      <h1 className="text-center pb-3 mb-4 text-white font-playfair text-4xl border-b border-b-gray-500">
        Discover Latest Tv Series
      </h1>

      <Genres
        type="movie"
        genres={genres}
        setGenres={setGenres}
        selectedGenres={selectedGenres}
        setSelectedGenres={setSelectedGenres}
        pageNumber={pageNumber}
        setPageNumber={setPageNumber}
      />

      <div className="flex justify-around flex-wrap gap-2 pb-5">
        {tvseries &&
          tvseries.map((tv) => (
            <MovieCard
              key={tv.id}
              id={tv.id}
              poster={tv.poster_path}
              title={tv.title || tv.name}
              date={tv.first_air_date || tv.release_date}
              mediaType="tv"
              rating={tv.vote_average}
            />
          ))}
      </div>

      {numberOfPages > 1 && (
        <CustomPagination
          setPage={setPageNumber}
          numberOfPages={numberOfPages}
        />
      )}
    </div>
  );
};

export default TvSeries;
