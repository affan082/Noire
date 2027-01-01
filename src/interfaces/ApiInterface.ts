export interface ApiResponse<T> {
  data: T;
  message?: string;
  isMock: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  isMock: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}
