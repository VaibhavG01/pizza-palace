import { Helmet } from 'react-helmet-async';

const NotFound  = () => {
  return (
    <div className='min-h-screen pt-10 px-4'>
      <Helmet>
        <title>NotFound | Pizza Palace</title>
      </Helmet>
      <h1 className='text-4xl text-primary font-bold text-center capitalize'>NotFound</h1>
    </div>
  );
};

export default NotFound;
