import { configureStore } from '@reduxjs/toolkit';
import displayReducer from './features/displaySlice';
import textReducer from './features/text-slice/textSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      text: textReducer,
      display: displayReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
