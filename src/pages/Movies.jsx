import { useState, useEffect } from 'react';
import axios from 'axios';
import CustomPagination from '../components/CustomPagination';
import MovieCard from '../components/MovieCard';
import Genres from '../components/Genres';
import useGenre from '../hooks/useGenre';

const Movies = () => {
  const auth_token = import.meta.env.VITE_TMDB_TOKEN;

  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);

  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfPages, setNumberOfPages] = useState();
  const genre = useGenre(selectedGenres);

  // const getMovies = async () => {
  //   try {
  //     const url = `https://api.themoviedb.org/3/discover/movie?page=${pageNumber}`;

  //     const response = await fetch(url, {
  //       method: 'GET',
  //       headers: {
  //         Authorization: `Bearer ${auth_token}`,
  //         accept: 'application/json',
  //       },
  //     });

  //     if (!response.ok) {
  //       throw new Error(`HTTP error! status: ${response.status}`);
  //     }

  //     const data = await response.json();

  //     // fetch returns the parsed object, so we use data.results directly
  //     setMovies(data.results);
  //     console.log(data);
  //   } catch (error) {
  //     console.error('Error fetching data with fetch:', error);
  //   }
  // };

  const getMovies = async () => {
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
            with_genres: genre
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
      setMovies(data.results);
      setNumberOfPages(data.total_pages);
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  useEffect(() => {
    getMovies();
    //eslint-disable-next-line
  }, [pageNumber, genre]);

  return (
    <div className="pt-24 pb-10 px-4">
      <h1 className="text-center pb-3 mb-4 text-white font-playfair text-4xl border-b border-b-gray-500">
        Discover Movies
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
        {movies &&
          movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              poster={movie.poster_path}
              title={movie.title || movie.name}
              date={movie.first_air_date || movie.release_date}
              mediaType="movie"
              rating={movie.vote_average}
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

export default Movies;
