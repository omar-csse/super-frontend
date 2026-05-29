import { memo } from 'react';

import type { CardColorVariant } from '~/components/ui';
import ServiceCard from '~/components/home/service-card';

//
//

interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
  iconText?: string;
  colorVariant?: CardColorVariant;
  url?: string;
}

//
//

interface ServiceSectionProps {
  title: string;
  services: ServiceItem[];
}

//
//

const ServiceSection: React.FC<ServiceSectionProps> = memo(({ title, services }) => {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
});

export default ServiceSection;
export type { ServiceItem };