export interface BackendPagination<T> {
  total: number;
  pages: number;
  pageNum: number;
  pageSize: number;
  records: T[];
}

export interface FrontendPagination<T> {
  list: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export function adaptPagination<T>(response: BackendPagination<T>): FrontendPagination<T> {
  return {
    list: response.records,
    pagination: {
      page: response.pageNum,
      pageSize: response.pageSize,
      total: response.total,
      totalPages: response.pages
    }
  };
}

export function toBackendPagination(params: {
  page?: number;
  pageSize?: number;
}): { pageNum: number; pageSize: number } {
  return {
    pageNum: params.page ?? 1,
    pageSize: params.pageSize ?? 10
  };
}

export function createEmptyPagination<T>(): FrontendPagination<T> {
  return {
    list: [],
    pagination: {
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0
    }
  };
}

export function hasMorePages(pagination: FrontendPagination<unknown>['pagination']): boolean {
  return pagination.page < pagination.totalPages;
}

export function calculatePageCount(total: number, pageSize: number): number {
  return Math.ceil(total / pageSize);
}
