import { IdeasPage } from '@/_pages/ideas-page';
import { routing } from '@/i18n/routing';

import { IntlMessages } from '../intl-messages';
import { localizedMetadata } from '../localized-metadata';

export const generateMetadata = localizedMetadata('IDEAS');

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

const IdeasRoute = () => (
  <IntlMessages namespaces={['IDEAS', 'WISH']}>
    <IdeasPage />
  </IntlMessages>
);

export default IdeasRoute;
