import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3b82f6', // Bright Tailwind blue for the active page background
    },
    text: {
      primary: '#ffffff', // Forces regular page numbers to be pure white
      secondary: '#9ca3af', // Forces the ellipsis (...) to be a readable light gray
    },
  },
  components: {
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: '#ffffff', // Ensures all numbers are white
          borderColor: 'rgba(255, 255, 255, 0.23)', // Gives unselected boxes a subtle border
          '&.Mui-selected': {
            color: '#ffffff', // Keeps active page number white
            backgroundColor: '#3b82f6', // Keeps active background bright blue
          },
        },
      },
    },
  },
});

const CustomPagination = ({ setPage, numberOfPages = 20 }) => {
  // Scroll to top when page changes
  const handlePageChange = (page) => {
    setPage(Number(page));
    window.scroll(0, 0);
  };

  return (
    <Stack
      spacing={2}
      className="text-white text-lg flex items-center"
    >
      <ThemeProvider theme={darkTheme}>
        <Pagination
          variant="outlined"
          shape="rounded"
          onChange={(e, value) => handlePageChange(value)}
          count={numberOfPages}
          color="primary"
          size="large"
          hideNextButton
          hidePrevButton
        />
      </ThemeProvider>
    </Stack>
  );
};

export default CustomPagination;
