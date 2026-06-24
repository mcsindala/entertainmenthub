import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';
import CustomPagination from './CustomPagination';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const Genres = ({
  type,
  genres,
  setGenres,
  selectedGenres,
  setSelectedGenres,
  pageNumber,
  setPageNumber,
  numberOfPages,
  setNumberOfPages,
}) => {
  const auth_token = import.meta.env.VITE_TMDB_TOKEN;

  const getGenres = async () => {
    const response = await axios.get(
      'https://api.themoviedb.org/3/genre/movie/list',
      {
        headers: {
          Authorization: `Bearer ${auth_token}`,
          Accept: 'application/json',
        },
      }
    );

    console.log(response);

    const fetchedGenres = response.data.genres;
    console.log(fetchedGenres);

    setGenres(fetchedGenres);
  };
  useEffect(() => {
    getGenres();
  }, []);

  const addGenre = (singleGenre) => {
    setSelectedGenres([...selectedGenres, singleGenre]);
    setGenres(genres.filter((genre) => genre.id !== singleGenre.id));
    setPageNumber(1);
  };

  const removeGenre = (singleGenre) => {
    setSelectedGenres(
      selectedGenres.filter((selectedG) => selectedG.id !== singleGenre.id)
    );
    setGenres([...genres, singleGenre]);
    setPageNumber(1);
  };

  return (
    <div>
      <Stack
        direction="row"
        spacing={1}
        className="pb-4 flex items-center flex-wrap justify-start"
      >
        {selectedGenres &&
          selectedGenres.map((genre) => (
            <Chip
              label={genre.name}
              size="small"
              clickable
              color="primary"
              key={genre.id}
              onDelete={() => removeGenre(genre)}
              className="my-1!"
            />
          ))}
        {genres &&
          genres.map((genre) => (
            <Chip
              label={genre.name}
              clickable
              key={genre.id}
              className="my-1! bg-gray-300! font-poppins!"
              onClick={() => addGenre(genre)}
            />
          ))}
      </Stack>
    </div>
  );
};

export default Genres;
