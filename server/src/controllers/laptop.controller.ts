import { Request, Response } from "express"
import pool from "../config/db.postgresql.js"

export const getAllLaptops = async (req: Request, res: Response) => {
    try {
        const { q, sort, order, brand, category, price, ram, page, limit } = req.query;

        // type checking
        const search = typeof q === 'string' ? q.trim() : '';
        const sortBy = typeof sort === 'string' ? sort : 'created_at';
        const orderBy = typeof order === 'string' ? order.toUpperCase() : 'DESC';
        const brandName = typeof brand === 'string' ? brand : '';
        const categoryName = typeof category === 'string' ? category : '';
        const priceRange = typeof price === 'string' ? price : 'all';
        const ramRange = typeof ram === 'string' ? Number(ram) : 0;

        // pagination
        const pageNumber = typeof page === 'string' ? Number(page) : 1;
        const limitNumber = typeof page === 'string' ? Number(limit) : 6;

        const currentPage = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
        const pageSize = Number.isInteger(limitNumber) && limitNumber > 0 ? Math.min(limitNumber, 100) : 6;
        const offset = (currentPage - 1) * 6;

        // sql conditions and values
        const conditions: string[] = [];
        const values: (string)[] = [];

        // search
        if (search) {
            values.push(`%${search}%`);

            conditions.push(`
                    (
                        name ILIKE $${values.length}
                        OR model ILIKE $${values.length}
                        OR processor ILIKE $${values.length}
                    )
                `);
        }

        // brand
        if (brandName && brandName !== 'all') {
            values.push(brandName);
            conditions.push(`brand = $${values.length}`);
        }

        // category
        if (categoryName && categoryName !== 'all') {
            values.push(categoryName);
            conditions.push(`category = $${values.length}`);
        }

        // price
        if (priceRange && priceRange !== 'all') {
            const [minPrice, maxPrice] = priceRange.split('-').map(Number);

            if (Number.isFinite(minPrice) && Number.isFinite(maxPrice)) {
                values.push(minPrice.toString(), maxPrice.toString());

                conditions.push(
                    `price BETWEEN $${values.length - 1} AND $${values.length}`
                );
            }
        }

        if (priceRange === '100000+') {
            values.push('100000');
            conditions.push(`price > $${values.length}`);
        }

        // ram
        if (Number.isFinite(ramRange) && ramRange > 0) {
            values.push(ramRange.toString());
            conditions.push(`ram = $${values.length}`);
        }

        // pagination
        const whereClause = conditions.length > 0
            ? ` WHERE ${conditions.join(' AND ')}`
            : '';

        const countSql = `SELECT COUNT(*) FROM laptops${whereClause}`;
        const countResult = await pool.query(countSql, values);

        const totalLaptops = Number(countResult.rows[0].count);
        const totalPages = Math.ceil(totalLaptops / pageSize);

        // build sql query
        let sql = `SELECT * FROM laptops`;

        if (conditions.length > 0) {
            sql += ` WHERE ${conditions.join(' AND ')}`;
        }

        sql += ` ORDER BY ${sortBy} ${orderBy}`;

        values.push(pageSize.toString(), offset.toString());

        sql += ` LIMIT $${values.length - 1} OFFSET $${values.length}`;

        const result = await pool.query(sql, values);

        // Get all available brands
        const brandsResult = await pool.query(
            `SELECT DISTINCT brand FROM laptops
            WHERE brand IS NOT NULL
            ORDER BY brand`
        );

        // Get all available categories
        const categoriesResult = await pool.query(
            `SELECT DISTINCT category FROM laptops
            WHERE category IS NOT NULL
            ORDER BY category`
        );

        // Get all available RAM options
        const ramsResult = await pool.query(
            `SELECT DISTINCT ram FROM laptops
            WHERE ram IS NOT NULL
            ORDER BY ram`
        );

        res.status(200).json({
            message: 'Laptops fetched successfully',
            laptops: result.rows,
            filters: {
                brands: brandsResult.rows.map((item) => item.brand),
                categories: categoriesResult.rows.map((item) => item.category),
                rams: ramsResult.rows.map((item) => item.ram)
            },
            pagination: {
                currentPage,
                pageSize,
                totalLaptops,
                totalPages,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1
            }
        });
    }
    catch (error) {
        console.error('User fetching failed with:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
}

export const getLaptopBySlug = async (req: Request, res: Response) => {
    try {
        const { slug } = req.params;

        const result = await pool.query(
            `SELECT * FROM laptops
            WHERE slug = $1`,
            [slug]
        );

        const laptop = result.rows[0];
        if (!laptop) {
            return res.status(404).json({
                message: 'Laptop not found'
            });
        }

        res.status(200).json({
            message: 'Laptop retreive successfully',
            laptop
        });
    }
    catch (error) {
        console.error('Laptop fetch failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const createLaptopReview = async (req: Request, res: Response) => {
    try {
        const { email, laptopId, review, } = req.body;
        if (!email || !laptopId || !review) {
            return res.status(400).json({
                message: 'Email, laptopId, and review are required '
            });
        }

        const result = await pool.query(
            `INSERT INTO laptop_reviews(email, laptop_id, review)
            VALUES($1, $2, $3)
            RETURNING *`,
            [email, laptopId, review]
        );

        const laptopReview = result.rows[0];

        res.status(201).json({
            message: 'Laptop review created successfully',
            review: laptopReview
        });
    }
    catch (error) {
        console.error('Creating laptop review failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const getSingleLaptopReviews = async (req: Request, res: Response) => {
    try {
        const { laptopId } = req.params;
        if (!laptopId) {
            return res.status(400).json({
                message: 'Laptop id is required'
            });
        }

        const result = await pool.query(
            `SELECT * FROM laptop_reviews
            WHERE laptop_id = $1
            ORDER BY created_at DESC`,
            [laptopId]
        );

        const reviews = result.rows;

        return res.status(200).json({
            message: 'Laptop reviews fetched successfully',
            reviews
        });
    }
    catch (error) {
        console.error('Laptop reviews fetching failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
};

export const createLaptop = async (req: Request, res: Response) => {
    try {
        const {
            name,
            slug,
            brand,
            model,
            price,
            processor,
            ram,
            storage,
            gpu,
            display,
            refresh_rate,
            battery,
            weight,
            operating_system,
            description,
            stock,
            rating,
            category,
            is_featured
        } = req.body;

        const userId = req.user?.id;
        if (!userId) {
            return res.status(400).json({
                message: 'You must be logged in to create a laptop.'
            });
        }

        if (!name || !slug || !brand || !model || !price) {
            return res.status(400).json({
                message: 'Required laptop fields are missing'
            });
        }

        const result = await pool.query(
            `INSERT INTO user_created_laptops (
                user_id, name, slug, brand, model, price, processor, ram, storage,
                gpu, display, refresh_rate, battery, weight, operating_system,
                description, stock, rating, category, is_featured
            )
            VALUES (
                $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13,
                $14, $15, $16, $17, $18, $19, $20
            )
            RETURNING *`,
            [
                userId, name, slug, brand, model, price, processor, ram, storage, gpu, display, refresh_rate, battery, weight, operating_system, description, stock, rating, category, is_featured
            ]
        );

        const laptop = result.rows[0];

        res.status(201).json({
            message: 'Laptop created successfully',
            laptop
        });
    }
    catch (error) {
        console.error('Laptop creation failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const getUserLaptops = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const result = await pool.query(
            `SELECT * FROM user_created_laptops
            WHERE user_id = $1`,
            [userId]
        );

        const laptops = result.rows;

        res.status(200).json({
            message: 'User laptops fetch successfully',
            laptops
        });
    }
    catch (error) {
        console.error('User laptops fetching failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const getUserReviews = async (req: Request, res: Response) => {
    try {
        const userEmail = req.params.userEmail;
        if (!userEmail) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const result = await pool.query(
            `SELECT * FROM laptop_reviews
            WHERE email = $1`,
            [userEmail]
        );

        const reviews = result.rows;

        res.status(200).json({
            message: 'User reviews fetch successfully',
            reviews
        });
    }
    catch (error) {
        console.error('User reviews fetch failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}