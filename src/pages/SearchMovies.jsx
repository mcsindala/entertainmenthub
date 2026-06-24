import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import { useState, useEffect } from 'react';
import CustomPagination from '../components/CustomPagination';
import axios from 'axios';
import MovieCard from '../components/MovieCard';

const SearchMovies = () => {
  const auth_token = import.meta.env.VITE_TMDB_TOKEN;

  const [searchType, setSearchType] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [content, setContent] = useState([]);
  const [numOfPages, setNumOfPages] = useState();

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#fff',
      },
    },
  });

  const endpoint = searchType
    ? 'https://api.themoviedb.org/3/search/tv'
    : 'https://api.themoviedb.org/3/search/movie';

  const getMovies = async () => {
    const response = await axios.get(endpoint, {
      headers: {
        Authorization: `Bearer ${auth_token}`,
        accept: 'application/json',
      },
      params: {
        include_adult: false,
        page: page,
        query: searchText,
        language: 'en-US',
      },
    });

    const data = response.data;
    console.log(data);

    setContent(data.results);
    setNumOfPages(data.total_pages);
  };

  useEffect(() => {
    window.scroll(0, 0);
    getMovies();
    // eslint-disable-next-line
  }, [searchType, page]);

  return (
    <div className="pt-24 pb-10 px-4">
      <h1 className="text-center pb-3 mb-4 text-white font-playfair text-4xl border-b border-b-gray-500">
        Search movies and Tv Series
      </h1>

      <ThemeProvider theme={darkTheme}>
        <Box
          className="flex items-center gap-3 mb-4"
          component="form"
          noValidate
          autoComplete="off"
        >
          <TextField
            fullWidth
            label="Search movies or TV series"
            variant="filled"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            sx={{
              input: {
                color: 'white',
                fontSize: '1.1rem',
              },

              label: {
                color: 'gray',
              },

              '& .MuiFilledInput-root': {
                backgroundColor: '#1f2937',
                borderRadius: '5px',
              },

              '& .MuiFilledInput-root:hover': {
                backgroundColor: '#374151',
              },

              '& .MuiFilledInput-root.Mui-focused': {
                backgroundColor: '#374151',
              },
            }}
          />
          <Button
            onClick={getMovies}
            variant="contained"
            sx={{
              minWidth: '55px',
              width: '55px',
              height: '55px',
              borderRadius: '5px',
            }}
          >
            <SearchIcon fontSize="large" />
          </Button>
        </Box>

        <Tabs
          value={searchType}
          onChange={(event, newValue) => {
            setSearchType(newValue);
            setPage(1);
          }}
          indicatorColor="primary"
          textColor="primary"
          centered
        >
          <Tab label="Search Movies" />
          <Tab label="Search TV Series" />
        </Tabs>
      </ThemeProvider>

      <div className="flex justify-around flex-wrap gap-2 pb-5">
        {content &&
          content.map((c) => (
            <MovieCard
              key={c.id}
              id={c.id}
              poster={c.poster_path}
              title={c.title || c.name}
              date={c.first_air_date || c.release_date}
              mediaType={searchType ? 'tv' : 'movie'}
              rating={c.vote_average}
            />
          ))}
        {searchText &&
          content.length === 0 &&
          (searchType ? (
            <h2 className="mt-8 text-white font-poppins text-2xl">
              No Series Found
            </h2>
          ) : (
            <h2 className="mt-8 text-white font-poppins text-2xl">
              No Movies Found
            </h2>
          ))}
      </div>
      {numOfPages > 1 && (
        <CustomPagination setPage={setPage} numberOfPages={numOfPages} />
      )}
    </div>
  );
};

export default SearchMovies;
