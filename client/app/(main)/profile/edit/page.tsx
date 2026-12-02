import type { Metadata } from 'next';

import { EditProfilePage } from '@/_pages/edit-profile-page';

export const metadata: Metadata = {
  title: 'Edit profile',
};

const EditProfileRoute = () => <EditProfilePage />;

export default EditProfileRoute;
