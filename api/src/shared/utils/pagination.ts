export interface PaginationQuery {
    page?: number;
    limit?: number;
}

export interface PaginatedResult<T> {
    totalItems: number;
    data: T[];
    totalPages: number;
    currentPage: number;
}

export const getPagination = (page: number, size: number) => {
    const limit = size ? +size : 10;
    const offset = page ? (page - 1) * limit : 0;
    return { limit, offset };
};

export const getPagingData = <T>(data: { count: number; rows: T[] }, page: number, limit: number): PaginatedResult<T> => {
    const { count: totalItems, rows: content } = data;
    const currentPage = page ? +page : 1;
    const totalPages = Math.ceil(totalItems / limit);

    return { totalItems, data: content, totalPages, currentPage };
};
