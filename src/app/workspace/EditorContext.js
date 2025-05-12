import { createContext, useContext } from 'react';

export const EditorContext = createContext({
  downloadNotes: () => {},
});

export const useEditorContext = () => useContext(EditorContext);