export interface FormData extends Record<string, string> {
  username: string;
  email: string;
  message: string;
}

export interface FormErrors {
  username: string[];
  email: string[];
  message: string[];
}
