export interface Attachment {
  name: string;
  icon: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  attachments: Attachment[];
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}

export interface Segment {
  isText: boolean;
  isCode: boolean;
  lang?: string;
  content: string;
}
