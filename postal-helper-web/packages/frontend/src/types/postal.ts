export interface ZipcodeData {
  address: string;
  zipcode6: string;
}

export interface ApiResponse {
  success: boolean;
  data?: ZipcodeData;
  error?: string;
}
