import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import MovieIcon from '@mui/icons-material/Movie';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate, useLocation } from 'react-router-dom';

export default function SimpleBottomNavigation() {

  const navigate = useNavigate();
  const location = useLocation();

  const getUrlPathName = () => {
    switch (location.pathname) {
      case '/':
        return 0;
      case '/movies':
        return 1;
      case '/tvseries':
        return 2;
      case '/searchmovies':
        return 3;
      default:
        return 0;
    }
  };

  const currentTabValue = getUrlPathName();

  const handlePathName = (newPathValue) => {
    if (newPathValue === 0) navigate('/');
    if (newPathValue === 1) navigate('/movies');
    if (newPathValue === 2) navigate('/tvseries');
    if (newPathValue === 3) navigate('/searchmovies');
  };

  // useEffect(() => {
  //   switch (value) {
  //     case 0:
  //       navigate('/');
  //       break;
  //     case 1:
  //       navigate('/movies');
  //       break;
  //     case 2:
  //       navigate('/tvseries');
  //       break;
  //     case 3:
  //       navigate('/searchmovies');
  //       break;
  //   }
  // }, [value, navigate]);

  return (
    <Box className="w-full fixed bottom-0 left-0 right-0 z-100">
      <BottomNavigation
        showLabels
        value={currentTabValue}
        onChange={(e, newPathValue) => handlePathName(newPathValue)}
        sx={{
          backgroundColor: '#1a2233',
          '& .MuiBottomNavigationAction-root': { color: '#ffffffda' }, // Dim white for unselected
          '& .Mui-selected, & .Mui-selected .MuiSvgIcon-root': {
            color: '#38bdf8',
          }, // Tailwind sky-400 for active
        }}
      >
        <BottomNavigationAction label="Trending" icon={<WhatshotIcon />} />
        <BottomNavigationAction label="Movies" icon={<MovieIcon />} />
        <BottomNavigationAction label="TV Series" icon={<LiveTvIcon />} />
        <BottomNavigationAction label="Search" icon={<SearchIcon />} />
      </BottomNavigation>
    </Box>
  );
}
