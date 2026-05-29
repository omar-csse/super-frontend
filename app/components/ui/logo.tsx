import { cn } from '~/lib/utils';

//
//

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  full?: boolean;
}

//
//

const sizeMap = {
  xs: 'w-10 h-10',
  sm: 'w-14 h-14',
  md: 'w-18 h-18',
  lg: 'w-22 h-22',
};

//
//

const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className,
  full = false,
}) => {
  return (
    <img
      src={full ? '/logo-full.svg' : '/logo.svg'}
      alt="SHARAKAT"
      decoding="async"
      className={cn(sizeMap[size], 'object-contain', className)}
      style={{ transform: 'translateZ(0)' }}
    />
  );
};

export { Logo };