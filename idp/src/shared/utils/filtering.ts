import { Op, WhereOptions } from 'sequelize';

export interface FilterConfig {
    search?: string;
    filters?: Record<string, any>;
}

export const buildWhereClause = (
    query: Record<string, any>,
    searchableFields: string[] = [],
    filterableFields: string[] = []
): WhereOptions => {
    const where: any = {};
    const { search, ...rest } = query;

    // Handle Global Search (OR condition across searchable fields)
    if (search && searchableFields.length > 0) {
        where[Op.or] = searchableFields.map(field => ({
            [field]: { [Op.iLike]: `%${search}%` }
        }));
    }

    // Handle Specific Field Filters (AND condition)
    filterableFields.forEach(field => {
        if (rest[field] !== undefined) {
            // Basic strict equality for now. 
            // Could be expanded later to support ranges, boolean conversion etc.
            let value = rest[field];

            // Handle booleans passed as strings
            if (value === 'true') value = true;
            if (value === 'false') value = false;

            where[field] = value;
        }
    });

    return where;
};
