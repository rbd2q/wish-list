import { EditProfilePage } from '@/_pages/edit-profile-page';

import { IntlMessages } from '../../../../intl-messages';
import { localizedMetadata } from '../../../../localized-metadata';

export const generateMetadata = localizedMetadata('PROFILE_EDIT');

const EditProfileRoute = () => (
  <IntlMessages namespaces={['PROFILE', 'PROFILE_PHOTO']}>
    <EditProfilePage />
  </IntlMessages>
);

export default EditProfileRoute;
