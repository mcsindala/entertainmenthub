import Header from '../components/Header';
import { Outlet } from 'react-router-dom';
import SimpleBottomNavigation from '../components/MainNav';
import { Container } from '@mui/material';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#39445A] scroll-smooth">
      <Header />
      <Container className="pb-10">
        <Outlet />
      </Container>
      <SimpleBottomNavigation />
    </div>
  );
};

export default MainLayout;
