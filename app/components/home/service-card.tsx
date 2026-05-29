import { memo } from 'react';

import { cn } from '~/lib/utils';
import { CardBg, type CardColorVariant } from '~/components/ui';

//
//

const VARIANT_STYLES: Record<
  CardColorVariant,
  { iconBg: string; iconText: string; hoverText: string; border: string }
> = {
  blue: {
    iconBg: 'bg-blue-50',
    iconText: 'text-blue-700',
    hoverText: 'group-hover:text-blue-900',
    border: 'hover:border-blue-600',
  },
  orange: {
    iconBg: 'bg-orange-50',
    iconText: 'text-orange-700',
    hoverText: 'group-hover:text-orange-900',
    border: 'hover:border-orange-600',
  },
  purple: {
    iconBg: 'bg-purple-50',
    iconText: 'text-purple-700',
    hoverText: 'group-hover:text-purple-900',
    border: 'hover:border-purple-600',
  },
};

//
//

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: string;
  iconText?: string;
  colorVariant?: CardColorVariant;
  url?: string;
}

//
//

const ServiceCard: React.FC<ServiceCardProps> = memo(({
  title,
  description,
  icon,
  iconText,
  colorVariant = 'blue',
  url = '#',
}) => {
  const styles = VARIANT_STYLES[colorVariant];

  return (
    <a
      href={url}
      className={cn(
        'group block bg-white border border-gray-200 rounded-xl overflow-hidden',
        'hover:shadow-lg transition-all duration-200',
        styles.border,
      )}
    >
      <div className="h-16 relative overflow-hidden">
        <CardBg colorVariant={colorVariant} />
      </div>

      <div className="px-5 pb-5 -mt-6 relative z-10">
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm',
            styles.iconBg,
          )}
        >
          {icon ? (
            <img src={icon} alt="" className="w-7 h-7 object-contain" />
          ) : (
            <span className={cn('text-sm font-bold', styles.iconText)}>{iconText}</span>
          )}
        </div>

        <h3
          className={cn(
            'text-sm font-semibold text-gray-900 transition-colors',
            styles.hoverText,
          )}
        >
          {title}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
    </a>
  );
});

export default ServiceCard;