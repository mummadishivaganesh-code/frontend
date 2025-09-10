export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'loading';
  content: React.ReactNode;
};
