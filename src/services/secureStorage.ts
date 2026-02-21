import * as Keychain from 'react-native-keychain';

const SERVICE_NAME = 'com.cotraveller.auth';

export const saveToken = async (token: string) => {
  await Keychain.setGenericPassword(
    'auth',                 // username (dummy)
    token,                  // password (actual token)
    { service: SERVICE_NAME }
  );
};

export const getToken = async (): Promise<string | null> => {
  const credentials = await Keychain.getGenericPassword({
    service: SERVICE_NAME,
  });

  if (credentials) {
    return credentials.password;
  }

  return null;
};

export const clearToken = async () => {
  await Keychain.resetGenericPassword({
    service: SERVICE_NAME,
  });
};
