import { ProfilePage } from '@/_pages/profile-page';

import { IntlMessages } from '../../../intl-messages';
import { localizedMetadata } from '../../../localized-metadata';

export const generateMetadata = localizedMetadata('PROFILE');

const ProfileRoute = () => (
  <IntlMessages namespaces={['PROFILE', 'WISH']}>
    <ProfilePage />
  </IntlMessages>
);

export default ProfileRoute;
