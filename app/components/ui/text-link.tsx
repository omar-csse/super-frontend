import { cn } from '~/lib/utils';

//
//

interface TextLinkProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

//
//

const TextLink: React.FC<TextLinkProps> = ({ children, href = '#', onClick, className }) => {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={cn(
        'text-sm text-brand-900 underline hover:text-brand-700 transition-colors',
        className,
      )}
    >
      {children}
    </a>
  );
};

export { TextLink };
