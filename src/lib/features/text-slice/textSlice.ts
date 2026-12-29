import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import editorInitialTextMarkdown from './editorInitialTextMd';

export const textSlice = createSlice({
  name: 'text',
  initialState: editorInitialTextMarkdown,
  reducers: {
    setText: (_state, action: PayloadAction<string>) => {
      return action.payload;
    },
  },
});

export const { setText } = textSlice.actions;
export const selectText = (state: RootState) => state.text;

export default textSlice.reducer;
