
import MainLayout from '@/layouts/MainLayout';
import { FC } from 'react';
import './page.css';

const Page: FC = () => {
  return (
    <MainLayout>
      <div className="welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            YOUR PERSONAL MUSIC SPACE
          </span>

          <h1>
            Feel the <span>music.</span>
            <br />
            Live the moment.
          </h1>

          <p>
            Discover your favorite tracks, create your own
            collection and enjoy every moment.
          </p>

          <div className="welcome-decoration">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Page;
