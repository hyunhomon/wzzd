import { useTheme } from '@emotion/react';
import { Page } from '@/components/cores';
import Mobile from './mobile';
import Desktop from './desktop';

const Home = () => {
  const t = useTheme();

  return <Page mobile={<Mobile />} bg={t.colors.bgWeak} />;
};

export default Home;
