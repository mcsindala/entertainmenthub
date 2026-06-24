import { img_300, unavailable } from '../config/config.js';
import Badge from '@mui/material/Badge';

const MovieCard = ({ id, title, poster, date, mediaType, rating }) => {
  return (
    <div className="bg-[#282C34] flex flex-col p-1.5 rounded-xl w-55 m-1 mb-3 text-[#efefef] hover:text-[#282C34] hover:bg-white cursor-pointer transition-colors">
      <Badge
        badgeContent={rating.toFixed(2)}
        color={rating > 6 ? 'primary' : 'secondary'}
      />

      <img
        className="rounded-lg"
        src={poster ? `${img_300}/${poster}` : unavailable}
        alt={title}
      />
      <p className="text-center py-3 font-oswald tracking-wider text-2xl">
        {title}
      </p>
      <div className="flex items-center justify-between px-5 pb-2 text-md text-[#cccccc] font-light">
        <span className="font-poppins">
          {mediaType === 'tv' ? 'TV Series' : 'Movie'}
        </span>
        <span className="font-poppins text-sm">{date}</span>
      </div>
    </div>
  );
};

export default MovieCard;
