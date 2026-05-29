import { Logo } from '~/components/ui';

//
//

interface LoadingProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  full?: boolean;
  fullScreen?: boolean;
  className?: string;
}

//
//

const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  full = false,
  fullScreen = false,
  className,
}) => {
  const content = (
    <Logo
      size={size}
      full={full}
      className="loading-logo"
    />
  );

  //
  //

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center overflow-hidden">
        {content}
      </div>
    );
  }

  //
  //

  return (
    <div className={className}>
      {content}
    </div>
  );
};

//
//

export { Loading };