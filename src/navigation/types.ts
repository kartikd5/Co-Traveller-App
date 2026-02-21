export type AuthStackParamList = {
    Intro: undefined;
    Login: undefined;
    Register: undefined;
  };
  
  export type AppStackParamList = {
    Dashboard: undefined;
    PostDetails: { postId: string };
  };
  
  export type AnonymousTabParamList = {
    Home: undefined;
    Explore: undefined;
  };
  
  export type UserTabParamList = {
    Home: undefined;
    Explore: undefined;
    Profile: undefined;
    Settings: undefined;
  };