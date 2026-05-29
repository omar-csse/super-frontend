import { Helmet } from 'react-helmet-async';

//
//

interface MetaProps {
  title?: string;
  name?: string;
  content?: string;
  children?: React.ReactNode;
}

//
//

const Meta: React.FC<MetaProps> = ({ title, name, content, children }) => {
  return (
    <Helmet>
      <link rel="icon" type="image/x-icon" href="favicon/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="favicon/favicon-32.png" />
      <link rel="apple-touch-icon" href="favicon/apple-touch-icon.png" />
      {title && <title>{title}</title>}
      {name && content && <meta name={name} content={content} />}
      {children}
    </Helmet>
  );
};

export default Meta;
