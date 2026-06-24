import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import CustomPagination from '../components/CustomPagination';

const Trending = () => {
  const auth_token = import.meta.env.VITE_TMDB_TOKEN;
  const [trendingContent, setTrendingContent] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);

  const getTrending = async () => {
    try {
      const response = await axios.get(
        'https://api.themoviedb.org/3/trending/all/day',
        {
          headers: {
            Authorization: `Bearer ${auth_token}`,
            accept: 'application/json',
            // 'Accept-Encoding': 'identity',
          },
          params: {
            page: pageNumber,
          },
        }
      );
      setTrendingContent(response.data.results);
      console.log(response);
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  useEffect(() => {
    getTrending();
    //eslint-disable-next-line
  }, [pageNumber]);

  return (
    <div className="pt-24 pb-10 px-4">
      <h1 className="text-center pb-3 mb-4 text-white font-playfair text-4xl border-b border-b-gray-500">
        Trending Today
      </h1>

      <div className="flex justify-around flex-wrap gap-2 pb-5">
        {trendingContent &&
          trendingContent.map((content) => (
            <MovieCard
              key={content.id}
              id={content.id}
              poster={content.poster_path}
              title={content.title || content.name}
              date={content.first_air_date || content.release_date}
              mediaType={content.media_type}
              rating={content.vote_average}
            />
          ))}
      </div>
      <CustomPagination setPage={setPageNumber} />
    </div>
  );
};

export default Trending;
