import { Helmet } from 'react-helmet-async';

const Title = ({ title = 'VChat', description = 'This is the Chat App called vchat'}) => {
  return (
    <div>
      <Helmet>
        <title>{title}</title>
        <meta name='description' content={description} />
      </Helmet>
    </div>
  );
};

export default Title;
