require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;
const JWT_SECRET =
    process.env.JWT_SECRET || "smart_catalog_secret";

console.log(
    "Sarvam API key loaded:",
    !!process.env.SARVAM_API_KEY
);

// ===============================
// BACKEND VALIDATION HELPERS
// ===============================

const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const personNameRegex =
    /^[\p{L}][\p{L}\s.'-]*$/u;

const productNameRegex =
    /^[\p{L}\p{N}][\p{L}\p{N}\s&'().,-]*$/u;

const categoryRegex =
    /^[\p{L}\p{N}][\p{L}\p{N}\s&'().,-]*$/u;

function validateEmail(email) {
    const value = String(email || "").trim();

    return (
        value.length <= 150 &&
        emailRegex.test(value)
    );
}

function validatePassword(password) {
    const value = String(password || "");

    return (
        value.length >= 6 &&
        value.length <= 100 &&
        !/\s/.test(value)
    );
}

function validatePersonName(name) {
    const value = String(name || "").trim();

    return (
        value.length >= 2 &&
        value.length <= 50 &&
        personNameRegex.test(value)
    );
}

function validateShopName(shopName) {
    const value = String(shopName || "").trim();

    return (
        value.length >= 2 &&
        value.length <= 100 &&
        /^[\p{L}\p{N}][\p{L}\p{N}\s&'().,-]*$/u.test(
            value
        )
    );
}

function validateProduct(data) {
    const name = String(data.name || "").trim();
    const description = String(
        data.description || ""
    ).trim();
    const category = String(
        data.category || ""
    ).trim();
    const imageUrl = String(
        data.image_url || ""
    ).trim();

    const price = Number(data.price);
    const stock = Number(data.stock);

    if (!name) {
        return "Product name is required.";
    }

    if (name.length < 2 || name.length > 100) {
        return "Product name must be between 2 and 100 characters.";
    }

    if (!productNameRegex.test(name)) {
        return "Product name contains invalid characters.";
    }

    if (!description) {
        return "Product description is required.";
    }

    if (
        description.length < 10 ||
        description.length > 500
    ) {
        return "Description must be between 10 and 500 characters.";
    }

    if (
        description
            .split(/\s+/)
            .filter(Boolean)
            .length < 2
    ) {
        return "Description must contain at least 2 words.";
    }

    if (!category) {
        return "Product category is required.";
    }

    if (
        category.length < 2 ||
        category.length > 50
    ) {
        return "Category must be between 2 and 50 characters.";
    }

    if (!categoryRegex.test(category)) {
        return "Category contains invalid characters.";
    }

    if (
        !Number.isFinite(price) ||
        price <= 0 ||
        price > 1000000
    ) {
        return "Price must be between 1 and 1000000.";
    }

    if (
        !Number.isInteger(stock) ||
        stock < 0 ||
        stock > 1000000
    ) {
        return "Stock must be a whole number between 0 and 1000000.";
    }

    if (imageUrl) {
        try {
            const url = new URL(imageUrl);

            if (
                !["http:", "https:"].includes(
                    url.protocol
                )
            ) {
                return "Image URL must use http or https.";
            }

            if (imageUrl.length > 500) {
                return "Image URL must not exceed 500 characters.";
            }
        } catch {
            return "Please enter a valid image URL.";
        }
    }

    return null;
}

function validateProductId(productId) {
    return /^\d+$/.test(
        String(productId || "")
    );
}

// ===============================
// JWT AUTHENTICATION MIDDLEWARE
// ===============================

function authenticateToken(req, res, next) {
    const authHeader =
        req.headers["authorization"];

    const parts = String(
        authHeader || ""
    ).split(" ");

    const token =
        parts.length === 2 &&
        parts[0] === "Bearer"
            ? parts[1]
            : null;

    if (!token) {
        return res.status(401).json({
            error: "Access denied. Please login."
        });
    }

    jwt.verify(
        token,
        JWT_SECRET,
        (err, user) => {
            if (err) {
                return res.status(403).json({
                    error: "Invalid or expired token"
                });
            }

            req.user = user;
            next();
        }
    );
}

function authenticateRetailer(
    req,
    res,
    next
) {
    authenticateToken(req, res, () => {
        if (req.user?.role !== "retailer") {
            return res.status(403).json({
                error:
                    "Retailer access is required."
            });
        }

        next();
    });
}

function authenticateCustomer(req, res, next) {
    authenticateToken(req, res, () => {
        if (req.user?.role !== "user") {
            return res.status(403).json({
                error: "Customer access is required."
            });
        }
        next();
    });
}

// ===============================
// TEST ROUTE
// ===============================

app.get("/", (req, res) => {
    res.send(
        "Smart Regional Catalog Backend is running!"
    );
});

// ===============================
// GET ALL PRODUCTS
// PUBLIC ROUTE
// ===============================

app.get(
    "/api/products",
    (req, res) => {
        const sql = `
            SELECT
                p.id,
                p.retailer_id,
                p.name,
                p.description,
                p.name_en,
                p.name_te,
                p.description_en,
                p.description_te,
                p.price,
                p.category,
                p.image_url,
                p.stock,
                r.shop_name,
                r.owner_name,
                r.whatsapp_number
            FROM products p
            JOIN retailers r
                ON p.retailer_id = r.id
        `;

        db.query(
            sql,
            (err, results) => {
                if (err) {
                    console.error(
                        "Error fetching products:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to fetch products"
                    });
                }

                res.json(results);
            }
        );
    }
);

// ===============================
// GET PRODUCT BY ID
// PUBLIC ROUTE
// ===============================

app.get(
    "/api/products/:id",
    (req, res) => {
        const productId =
            req.params.id;

        if (!validateProductId(productId)) {
            return res.status(400).json({
                error:
                    "Invalid product ID."
            });
        }

        const sql = `
            SELECT
                p.id,
                p.retailer_id,
                p.name,
                p.description,
                p.name_en,
                p.name_te,
                p.description_en,
                p.description_te,
                p.price,
                p.category,
                p.image_url,
                p.stock,
                r.shop_name,
                r.owner_name,
                r.whatsapp_number
            FROM products p
            JOIN retailers r
                ON p.retailer_id = r.id
            WHERE p.id = ?
        `;

        db.query(
            sql,
            [productId],
            (err, results) => {
                if (err) {
                    console.error(
                        "Error fetching product:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to fetch product"
                    });
                }

                if (
                    results.length === 0
                ) {
                    return res.status(404).json({
                        error:
                            "Product not found"
                    });
                }

                res.json(results[0]);
            }
        );
    }
);

// ===============================
// RETAILER REGISTRATION
// PUBLIC ROUTE
// ===============================

app.post(
    "/api/auth/register",
    async (req, res) => {
        try {
            const shopName = String(
                req.body.shop_name || ""
            ).trim();

            const ownerName = String(
                req.body.owner_name || ""
            ).trim();

            const retailerEmail = String(
                req.body.email || ""
            ).trim();

            const retailerPassword =
                String(
                    req.body.password || ""
                );

            const whatsappNumber =
                String(
                    req.body.whatsapp || ""
                ).replace(/\D/g, "");

            if (!validateShopName(shopName)) {
                return res.status(400).json({
                    error:
                        "Shop name must be between 2 and 100 characters and contain valid characters."
                });
            }

            if (
                !validatePersonName(
                    ownerName
                )
            ) {
                return res.status(400).json({
                    error:
                        "Please enter a valid owner name."
                });
            }

            if (
                !validateEmail(
                    retailerEmail
                )
            ) {
                return res.status(400).json({
                    error:
                        "Please enter a valid email address."
                });
            }

            if (
                !validatePassword(
                    retailerPassword
                )
            ) {
                return res.status(400).json({
                    error:
                        "Password must be at least 6 characters and must not contain spaces."
                });
            }

            if (
                whatsappNumber &&
                !/^[6-9]\d{9}$/.test(
                    whatsappNumber
                )
            ) {
                return res.status(400).json({
                    error:
                        "Please enter a valid 10-digit WhatsApp number."
                });
            }

            const checkSql = `
                SELECT id
                FROM retailers
                WHERE email = ?
            `;

            db.query(
                checkSql,
                [retailerEmail],
                async (
                    err,
                    results
                ) => {
                    if (err) {
                        console.error(
                            "Error checking retailer email:",
                            err
                        );

                        return res.status(500).json({
                            error:
                                "Database error"
                        });
                    }

                    if (
                        results.length > 0
                    ) {
                        return res.status(409).json({
                            error:
                                "Email already registered"
                        });
                    }

                    const hashedPassword =
                        await bcrypt.hash(
                            retailerPassword,
                            10
                        );

                    const insertSql = `
                        INSERT INTO retailers
                        (
                            shop_name,
                            owner_name,
                            email,
                            password,
                            whatsapp_number
                        )
                        VALUES (?, ?, ?, ?, ?)
                    `;

                    db.query(
                        insertSql,
                        [
                            shopName,
                            ownerName,
                            retailerEmail,
                            hashedPassword,
                            whatsappNumber ||
                                null
                        ],
                        (
                            err,
                            result
                        ) => {
                            if (err) {
                                console.error(
                                    "Error registering retailer:",
                                    err
                                );

                                return res.status(500).json({
                                    error:
                                        "Registration failed"
                                });
                            }

                            res.status(201).json({
                                message:
                                    "Retailer registered successfully",
                                retailer_id:
                                    result.insertId
                            });
                        }
                    );
                }
            );
        } catch (error) {
            console.error(
                "Registration error:",
                error
            );

            res.status(500).json({
                error:
                    "Something went wrong"
            });
        }
    }
);

// ===============================
// RETAILER LOGIN
// PUBLIC ROUTE
// ===============================

app.post(
    "/api/auth/login",
    async (req, res) => {
        try {
            const loginEmail = String(
                req.body.email || ""
            ).trim();

            const loginPassword =
                String(
                    req.body.password || ""
                );

            if (!loginEmail) {
                return res.status(400).json({
                    error:
                        "Email is required."
                });
            }

            if (
                !validateEmail(
                    loginEmail
                )
            ) {
                return res.status(400).json({
                    error:
                        "Please enter a valid email address."
                });
            }

            if (!loginPassword) {
                return res.status(400).json({
                    error:
                        "Password is required."
                });
            }

            if (
                loginPassword.length < 6
            ) {
                return res.status(400).json({
                    error:
                        "Password must be at least 6 characters."
                });
            }

            const sql = `
                SELECT
                    id,
                    shop_name,
                    owner_name,
                    email,
                    password,
                    whatsapp_number
                FROM retailers
                WHERE email = ?
            `;

            db.query(
                sql,
                [loginEmail],
                async (
                    err,
                    results
                ) => {
                    if (err) {
                        console.error(
                            "Login database error:",
                            err
                        );

                        return res.status(500).json({
                            error:
                                "Database error"
                        });
                    }

                    if (
                        results.length === 0
                    ) {
                        return res.status(401).json({
                            error:
                                "Invalid email or password"
                        });
                    }

                    const retailer =
                        results[0];

                    const passwordMatch =
                        await bcrypt.compare(
                            loginPassword,
                            retailer.password
                        );

                    if (!passwordMatch) {
                        return res.status(401).json({
                            error:
                                "Invalid email or password"
                        });
                    }

                    const token =
                        jwt.sign(
                            {
                                id: retailer.id,
                                email: retailer.email,
                                role: "retailer"
                            },
                            JWT_SECRET,
                            {
                                expiresIn:
                                    "1h"
                            }
                        );

                    res.json({
                        message:
                            "Login successful",

                        token,

                        retailer: {
                            id: retailer.id,
                            shop_name:
                                retailer.shop_name,
                            owner_name:
                                retailer.owner_name,
                            email:
                                retailer.email,
                            whatsapp_number:
                                retailer.whatsapp_number
                        }
                    });
                }
            );
        } catch (error) {
            console.error(
                "Retailer login error:",
                error
            );

            res.status(500).json({
                error:
                    "Internal server error"
            });
        }
    }
);

// ===============================
// GET RETAILER PROFILE
// PROTECTED ROUTE
// ===============================

app.get(
    "/api/retailer/profile",
    authenticateRetailer,
    (req, res) => {
        const retailerId =
            req.user.id;

        const sql = `
            SELECT
                id,
                shop_name,
                owner_name,
                email,
                whatsapp_number
            FROM retailers
            WHERE id = ?
        `;

        db.query(
            sql,
            [retailerId],
            (err, results) => {
                if (err) {
                    console.error(
                        "Profile error:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to fetch profile"
                    });
                }

                if (
                    results.length === 0
                ) {
                    return res.status(404).json({
                        error:
                            "Retailer not found"
                    });
                }

                res.json(results[0]);
            }
        );
    }
);

// ===============================
// GET RETAILER PRODUCTS
// PROTECTED ROUTE
// ===============================

app.get(
    "/api/retailer/products",
    authenticateRetailer,
    (req, res) => {
        const retailerId =
            req.user.id;

        const sql = `
            SELECT
                p.id,
                p.retailer_id,
                p.name,
                p.description,
                p.name_en,
                p.name_te,
                p.description_en,
                p.description_te,
                p.price,
                p.category,
                p.image_url,
                p.stock,
                r.shop_name,
                r.owner_name
            FROM products p
            JOIN retailers r
                ON p.retailer_id = r.id
            WHERE p.retailer_id = ?
        `;

        db.query(
            sql,
            [retailerId],
            (err, results) => {
                if (err) {
                    console.error(
                        "Error fetching retailer products:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Database error"
                    });
                }

                res.json(results);
            }
        );
    }
);

// ===============================
// ADD RETAILER PRODUCT
// PROTECTED ROUTE
// ===============================

app.post(
    "/api/retailer/products",
    authenticateRetailer,
    (req, res) => {
        const retailerId =
            req.user.id;

        const {
            name,
            description,
            name_en,
            name_te,
            description_en,
            description_te,
            price,
            category,
            image_url,
            stock
        } = req.body;

        const payload = {
            name:
                name ||
                name_en,
            description:
                description ||
                description_en,
            category,
            price,
            image_url,
            stock
        };

        const validationError =
            validateProduct(payload);

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const productName =
            String(
                payload.name
            ).trim();

        const productDescription =
            String(
                payload.description
            ).trim();

        const productCategory =
            String(
                payload.category
            ).trim();

        const productImageUrl =
            String(
                payload.image_url || ""
            ).trim();

        const productPrice =
            Number(payload.price);

        const productStock =
            Number(payload.stock);

        const sql = `
            INSERT INTO products
            (
                retailer_id,
                name,
                description,
                name_en,
                name_te,
                description_en,
                description_te,
                price,
                category,
                image_url,
                stock
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                retailerId,
                productName,
                productDescription,
                String(
                    name_en ||
                        productName
                ).trim(),
                name_te
                    ? String(
                          name_te
                      ).trim()
                    : null,
                String(
                    description_en ||
                        productDescription
                ).trim(),
                description_te
                    ? String(
                          description_te
                      ).trim()
                    : null,
                productPrice,
                productCategory,
                productImageUrl ||
                    null,
                productStock
            ],
            (
                err,
                result
            ) => {
                if (err) {
                    console.error(
                        "Error adding product:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to add product"
                    });
                }

                res.status(201).json({
                    message:
                        "Product added successfully",
                    product_id:
                        result.insertId
                });
            }
        );
    }
);

// ===============================
// UPDATE RETAILER PRODUCT
// PROTECTED ROUTE
// ===============================

app.put(
    "/api/retailer/products/:id",
    authenticateRetailer,
    (req, res) => {
        const retailerId =
            req.user.id;

        const productId =
            req.params.id;

        if (!validateProductId(productId)) {
            return res.status(400).json({
                error:
                    "Invalid product ID."
            });
        }

        const {
            name,
            description,
            name_en,
            name_te,
            description_en,
            description_te,
            price,
            category,
            image_url,
            stock
        } = req.body;

        const payload = {
            name:
                name ||
                name_en,
            description:
                description ||
                description_en,
            category,
            price,
            image_url,
            stock
        };

        const validationError =
            validateProduct(payload);

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const productName =
            String(
                payload.name
            ).trim();

        const productDescription =
            String(
                payload.description
            ).trim();

        const productCategory =
            String(
                payload.category
            ).trim();

        const productImageUrl =
            String(
                payload.image_url || ""
            ).trim();

        const productPrice =
            Number(payload.price);

        const productStock =
            Number(payload.stock);

        const sql = `
            UPDATE products
            SET
                name = ?,
                description = ?,
                name_en = ?,
                name_te = ?,
                description_en = ?,
                description_te = ?,
                price = ?,
                category = ?,
                image_url = ?,
                stock = ?
            WHERE
                id = ?
                AND retailer_id = ?
        `;

        db.query(
            sql,
            [
                productName,
                productDescription,
                String(
                    name_en ||
                        productName
                ).trim(),
                name_te
                    ? String(
                          name_te
                      ).trim()
                    : null,
                String(
                    description_en ||
                        productDescription
                ).trim(),
                description_te
                    ? String(
                          description_te
                      ).trim()
                    : null,
                productPrice,
                productCategory,
                productImageUrl ||
                    null,
                productStock,
                productId,
                retailerId
            ],
            (
                err,
                result
            ) => {
                if (err) {
                    console.error(
                        "Error updating product:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to update product"
                    });
                }

                if (
                    result.affectedRows === 0
                ) {
                    return res.status(404).json({
                        error:
                            "Product not found or you do not own this product"
                    });
                }

                res.json({
                    message:
                        "Product updated successfully"
                });
            }
        );
    }
);

// ===============================
// DELETE RETAILER PRODUCT
// PROTECTED ROUTE
// ===============================

app.delete(
    "/api/retailer/products/:id",
    authenticateRetailer,
    (req, res) => {
        const retailerId =
            req.user.id;

        const productId =
            req.params.id;

        if (!validateProductId(productId)) {
            return res.status(400).json({
                error:
                    "Invalid product ID."
            });
        }

        const sql = `
            DELETE FROM products
            WHERE id = ?
            AND retailer_id = ?
        `;

        db.query(
            sql,
            [
                productId,
                retailerId
            ],
            (
                err,
                result
            ) => {
                if (err) {
                    console.error(
                        "Error deleting product:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to delete product"
                    });
                }

                if (
                    result.affectedRows === 0
                ) {
                    return res.status(404).json({
                        error:
                            "Product not found or you do not own this product"
                    });
                }

                res.json({
                    message:
                        "Product deleted successfully"
                });
            }
        );
    }
);

// ===============================
// TRANSLATION API - SARVAM
// ===============================

const translationLanguageCodes = {
    "en-IN": true,
    "te-IN": true,
    "hi-IN": true,
    "ta-IN": true,
    "kn-IN": true,
    "ml-IN": true
};

app.post(
    "/api/translate",
    async (req, res) => {
        try {
            const textValue = String(
                req.body.text || ""
            ).trim();

            const targetLanguage =
                String(
                    req.body.targetLanguage ||
                        ""
                ).trim();

            if (!textValue) {
                return res.status(400).json({
                    error:
                        "Text is required."
                });
            }

            if (textValue.length > 1000) {
                return res.status(400).json({
                    error:
                        "Text must not exceed 1000 characters."
                });
            }

            if (
                !translationLanguageCodes[
                    targetLanguage
                ]
            ) {
                return res.status(400).json({
                    error:
                        "Unsupported target language."
                });
            }

            if (
                !process.env.SARVAM_API_KEY
            ) {
                return res.status(500).json({
                    error:
                        "Translation service is not configured."
                });
            }

            if (
                targetLanguage ===
                "en-IN"
            ) {
                return res.json({
                    translatedText:
                        textValue
                });
            }

            const response =
                await fetch(
                    "https://api.sarvam.ai/translate",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                            "api-subscription-key":
                                process.env
                                    .SARVAM_API_KEY
                        },

                        body: JSON.stringify({
                            input:
                                textValue,
                            source_language_code:
                                "en-IN",
                            target_language_code:
                                targetLanguage,
                            speaker_gender:
                                "Female",
                            mode:
                                "formal",
                            model:
                                "sarvam-translate:v1"
                        })
                    }
                );

            const data =
                await response.json();

            if (!response.ok) {
                console.error(
                    "Sarvam error:",
                    data
                );

                return res.status(
                    response.status
                ).json({
                    error:
                        "Translation failed"
                });
            }

            res.json({
                translatedText:
                    data.translated_text ||
                    textValue
            });
        } catch (error) {
            console.error(
                "Translation server error:",
                error
            );

            res.status(500).json({
                error:
                    "Internal translation error"
            });
        }
    }
);

// ================================
// USER REGISTRATION
// ================================

app.post(
    "/api/users/register",
    async (req, res) => {
        try {
            const name = String(
                req.body.name || ""
            ).trim();

            const email = String(
                req.body.email || ""
            ).trim();

            const password = String(
                req.body.password || ""
            );

            if (!validatePersonName(name)) {
                return res.status(400).json({
                    error:
                        "Please enter a valid name."
                });
            }

            if (!validateEmail(email)) {
                return res.status(400).json({
                    error:
                        "Please enter a valid email address."
                });
            }

            if (!validatePassword(password)) {
                return res.status(400).json({
                    error:
                        "Password must be at least 6 characters and must not contain spaces."
                });
            }

            db.query(
                "SELECT id FROM users WHERE email = ?",
                [email],
                async (
                    err,
                    results
                ) => {
                    if (err) {
                        console.error(
                            "User check error:",
                            err
                        );

                        return res.status(500).json({
                            error:
                                "Database error"
                        });
                    }

                    if (
                        results.length > 0
                    ) {
                        return res.status(409).json({
                            error:
                                "User with this email already exists"
                        });
                    }

                    const hashedPassword =
                        await bcrypt.hash(
                            password,
                            10
                        );

                    db.query(
                        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                        [
                            name,
                            email,
                            hashedPassword
                        ],
                        (
                            err,
                            result
                        ) => {
                            if (err) {
                                console.error(
                                    "User registration error:",
                                    err
                                );

                                return res.status(500).json({
                                    error:
                                        "Failed to register user"
                                });
                            }

                            res.status(201).json({
                                message:
                                    "User registered successfully",
                                userId:
                                    result.insertId
                            });
                        }
                    );
                }
            );
        } catch (error) {
            console.error(
                "Registration error:",
                error
            );

            res.status(500).json({
                error:
                    "Internal server error"
            });
        }
    }
);

// ================================
// USER LOGIN
// ================================

app.post(
    "/api/users/login",
    (req, res) => {
        const email = String(
            req.body.email || ""
        ).trim();

        const password = String(
            req.body.password || ""
        );

        if (!email) {
            return res.status(400).json({
                error:
                    "Email is required."
            });
        }

        if (!validateEmail(email)) {
            return res.status(400).json({
                error:
                    "Please enter a valid email address."
            });
        }

        if (!password) {
            return res.status(400).json({
                error:
                    "Password is required."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error:
                    "Password must be at least 6 characters."
            });
        }

        db.query(
            "SELECT id, name, email, password FROM users WHERE email = ?",
            [email],
            async (
                err,
                results
            ) => {
                if (err) {
                    console.error(
                        "User login database error:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Database error"
                    });
                }

                if (
                    results.length === 0
                ) {
                    return res.status(401).json({
                        error:
                            "Invalid email or password"
                    });
                }

                const user =
                    results[0];

                const passwordMatch =
                    await bcrypt.compare(
                        password,
                        user.password
                    );

                if (!passwordMatch) {
                    return res.status(401).json({
                        error:
                            "Invalid email or password"
                    });
                }

                const token =
                    jwt.sign(
                        {
                            id: user.id,
                            email: user.email,
                            role: "user"
                        },
                        JWT_SECRET,
                        {
                            expiresIn:
                                "1h"
                        }
                    );

                res.json({
                    message:
                        "User login successful",

                    token,

                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            }
        );
    }
);

// ===============================
// CUSTOMER ACCOUNT FEATURES
// Orders, wishlist, reviews, and retailer order management
// ===============================

const ORDER_STATUSES = new Set([
    "placed",
    "accepted",
    "preparing",
    "ready_for_pickup",
    "dispatched",
    "delivered",
    "cancelled"
]);

const ORDER_STATUS_TRANSITIONS = {
    placed: ["accepted", "cancelled"],
    accepted: ["preparing", "cancelled"],
    preparing: ["ready_for_pickup", "dispatched", "cancelled"],
    ready_for_pickup: ["delivered", "cancelled"],
    dispatched: ["delivered"],
    delivered: [],
    cancelled: []
};

function validPositiveId(value) {
    return /^\d+$/.test(String(value || "")) && Number(value) > 0;
}

async function attachItemsToOrders(orders, executor = db.promise()) {
    if (!orders.length) {
        return [];
    }

    const orderIds = orders.map((order) => Number(order.order_id));
    const placeholders = orderIds.map(() => "?").join(",");
    const [itemRows] = await executor.execute(
        `SELECT order_id, product_id, product_name, unit_price, quantity, line_total
         FROM order_items
         WHERE order_id IN (${placeholders})
         ORDER BY id ASC`,
        orderIds
    );

    const itemsByOrder = new Map();
    for (const item of itemRows) {
        const key = Number(item.order_id);
        if (!itemsByOrder.has(key)) itemsByOrder.set(key, []);
        itemsByOrder.get(key).push({
            product_id: item.product_id,
            name: item.product_name,
            price: Number(item.unit_price),
            quantity: Number(item.quantity),
            line_total: Number(item.line_total)
        });
    }

    return orders.map((order) => ({
        ...order,
        order_id: Number(order.order_id),
        retailer_id: Number(order.retailer_id),
        total_amount: Number(order.total_amount),
        items: itemsByOrder.get(Number(order.order_id)) || []
    }));
}

// Place one checkout. The backend re-reads prices and retailer ownership from MySQL.
// A separate order is created for each retailer so each retailer can update their own status.
app.post("/api/orders", authenticateCustomer, async (req, res) => {
    let connection;
    try {
        const userId = Number(req.user.id);
        const customerName = String(req.body.customer_name || "").trim();
        const customerEmail = String(req.body.customer_email || req.user.email || "").trim();
        const customerPhone = String(req.body.customer_phone || "").replace(/\D/g, "");
        const deliveryAddress = String(req.body.delivery_address || "").trim();
        const requestedItems = req.body.items;

        if (!validatePersonName(customerName)) {
            return res.status(400).json({ error: "Please enter a valid customer name." });
        }
        if (!validateEmail(customerEmail)) {
            return res.status(400).json({ error: "The customer account has an invalid email address." });
        }
        if (!/^[6-9]\d{9}$/.test(customerPhone)) {
            return res.status(400).json({ error: "Enter a valid 10-digit Indian phone number." });
        }
        if (deliveryAddress.length < 10 || deliveryAddress.length > 300 || deliveryAddress.split(/\s+/).filter(Boolean).length < 3) {
            return res.status(400).json({ error: "Enter a complete delivery address (10–300 characters)." });
        }
        if (!Array.isArray(requestedItems) || requestedItems.length === 0 || requestedItems.length > 100) {
            return res.status(400).json({ error: "The order must contain between 1 and 100 items." });
        }

        const quantities = new Map();
        for (const item of requestedItems) {
            const productId = Number(item?.product_id);
            const quantity = Number(item?.quantity);
            if (!Number.isSafeInteger(productId) || productId <= 0 || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
                return res.status(400).json({ error: "Each order item must have a valid product ID and quantity from 1 to 99." });
            }
            quantities.set(productId, (quantities.get(productId) || 0) + quantity);
        }

        if (quantities.size > 100) {
            return res.status(400).json({ error: "Too many distinct products in one order." });
        }

        connection = await db.promise().getConnection();
        await connection.beginTransaction();

        const retailerGroups = new Map();
        for (const [productId, quantity] of quantities.entries()) {
            const [productRows] = await connection.execute(
                `SELECT p.id, p.retailer_id, p.name, p.price, p.stock,
                        r.shop_name, r.whatsapp_number
                 FROM products p
                 JOIN retailers r ON r.id = p.retailer_id
                 WHERE p.id = ? FOR UPDATE`,
                [productId]
            );

            if (!productRows.length) {
                const error = new Error(`Product ${productId} no longer exists.`);
                error.statusCode = 404;
                throw error;
            }

            const product = productRows[0];
            if (Number(product.stock) < quantity) {
                const error = new Error(`${product.name} does not have enough stock for this quantity.`);
                error.statusCode = 409;
                throw error;
            }

            const retailerId = Number(product.retailer_id);
            if (!retailerGroups.has(retailerId)) {
                retailerGroups.set(retailerId, {
                    retailer_id: retailerId,
                    shop_name: product.shop_name,
                    whatsapp_number: product.whatsapp_number || "",
                    items: []
                });
            }

            const group = retailerGroups.get(retailerId);
            const unitPrice = Number(product.price);
            const lineTotal = Math.round(unitPrice * quantity * 100) / 100;
            group.items.push({
                product_id: Number(product.id),
                name: product.name,
                price: unitPrice,
                quantity,
                line_total: lineTotal
            });
        }

        const createdOrders = [];
        for (const group of retailerGroups.values()) {
            const totalAmount = Math.round(
                group.items.reduce((sum, item) => sum + item.line_total, 0) * 100
            ) / 100;

            const [orderResult] = await connection.execute(
                `INSERT INTO orders
                    (user_id, retailer_id, customer_name, customer_email,
                     customer_phone, delivery_address, total_amount, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, 'placed')`,
                [userId, group.retailer_id, customerName, customerEmail,
                 customerPhone, deliveryAddress, totalAmount]
            );

            for (const item of group.items) {
                await connection.execute(
                    `INSERT INTO order_items
                        (order_id, product_id, product_name, unit_price, quantity, line_total)
                     VALUES (?, ?, ?, ?, ?, ?)`,
                    [orderResult.insertId, item.product_id, item.name,
                     item.price, item.quantity, item.line_total]
                );
            }

            createdOrders.push({
                order_id: Number(orderResult.insertId),
                retailer_id: group.retailer_id,
                shop_name: group.shop_name,
                whatsapp_number: group.whatsapp_number,
                customer_name: customerName,
                customer_email: customerEmail,
                customer_phone: customerPhone,
                delivery_address: deliveryAddress,
                total_amount: totalAmount,
                status: "placed",
                items: group.items
            });
        }

        await connection.commit();
        return res.status(201).json({
            message: "Order saved successfully.",
            orders: createdOrders
        });
    } catch (error) {
        if (connection) {
            try { await connection.rollback(); } catch (rollbackError) {
                console.error("Order rollback error:", rollbackError);
            }
        }
        console.error("Create order error:", error);
        return res.status(error.statusCode || 500).json({
            error: error.statusCode ? error.message : "Unable to save the order. Please try again."
        });
    } finally {
        if (connection) connection.release();
    }
});

// Customer order history and current statuses.
app.get("/api/orders", authenticateCustomer, async (req, res) => {
    try {
        const [orders] = await db.promise().execute(
            `SELECT o.id AS order_id, o.retailer_id, r.shop_name,
                    o.customer_name, o.customer_email, o.customer_phone,
                    o.delivery_address, o.total_amount, o.status,
                    o.created_at, o.updated_at
             FROM orders o
             JOIN retailers r ON r.id = o.retailer_id
             WHERE o.user_id = ?
             ORDER BY o.created_at DESC, o.id DESC`,
            [Number(req.user.id)]
        );
        return res.json(await attachItemsToOrders(orders));
    } catch (error) {
        console.error("Fetch customer orders error:", error);
        return res.status(500).json({ error: "Unable to load order history." });
    }
});

app.get("/api/orders/:id", authenticateCustomer, async (req, res) => {
    if (!validPositiveId(req.params.id)) {
        return res.status(400).json({ error: "Invalid order ID." });
    }
    try {
        const [orders] = await db.promise().execute(
            `SELECT o.id AS order_id, o.retailer_id, r.shop_name,
                    o.customer_name, o.customer_email, o.customer_phone,
                    o.delivery_address, o.total_amount, o.status,
                    o.created_at, o.updated_at
             FROM orders o
             JOIN retailers r ON r.id = o.retailer_id
             WHERE o.id = ? AND o.user_id = ?`,
            [Number(req.params.id), Number(req.user.id)]
        );
        if (!orders.length) return res.status(404).json({ error: "Order not found." });
        const [order] = await attachItemsToOrders(orders);
        return res.json(order);
    } catch (error) {
        console.error("Fetch order detail error:", error);
        return res.status(500).json({ error: "Unable to load order details." });
    }
});

// Retailers can only view and update orders assigned to their own store.

// ==========================================
// RETAILER ANALYTICS API
// ==========================================

app.get(
    "/api/retailer/analytics",
    authenticateRetailer,
    async (req, res) => {
        const retailerId = Number(req.user.id);
        const threshold = Number(req.query.threshold ?? 5);

        if (
            !Number.isInteger(threshold) ||
            threshold < 1 ||
            threshold > 1000
        ) {
            return res.status(400).json({
                error: "Threshold must be between 1 and 1000."
            });
        }

        try {
            const [productRows] = await db.promise().execute(
                `SELECT
                    COUNT(*) AS total_products,
                    COALESCE(SUM(stock), 0) AS total_inventory_units,
                    COALESCE(SUM(stock = 0), 0) AS out_of_stock_products,
                    COALESCE(SUM(stock > 0 AND stock <= ?), 0) AS low_stock_products
                 FROM products
                 WHERE retailer_id = ?`,
                [threshold, retailerId]
            );

            const [orderRows] = await db.promise().execute(
                `SELECT
                    COUNT(*) AS total_orders,
                    COALESCE(SUM(status IN (
                        'placed', 'accepted', 'preparing',
                        'ready_for_pickup', 'dispatched'
                    )), 0) AS active_orders,
                    COALESCE(SUM(status = 'placed'), 0) AS pending_orders,
                    COALESCE(SUM(status = 'delivered'), 0) AS delivered_orders,
                    COALESCE(SUM(
                        CASE WHEN status = 'delivered'
                        THEN total_amount ELSE 0 END
                    ), 0) AS delivered_revenue
                 FROM orders
                 WHERE retailer_id = ?`,
                [retailerId]
            );

            const [topProducts] = await db.promise().execute(
                `SELECT
                    oi.product_id,
                    oi.product_name,
                    SUM(oi.quantity) AS units_sold,
                    SUM(oi.line_total) AS order_value
                 FROM order_items oi
                 INNER JOIN orders o ON o.id = oi.order_id
                 WHERE o.retailer_id = ?
                   AND o.status IN (
                       'accepted', 'preparing',
                       'ready_for_pickup', 'dispatched', 'delivered'
                   )
                 GROUP BY oi.product_id, oi.product_name
                 ORDER BY units_sold DESC
                 LIMIT 5`,
                [retailerId]
            );

            const products = productRows[0];
            const orders = orderRows[0];

            res.json({
                total_products: Number(products.total_products),
                total_inventory_units: Number(products.total_inventory_units),
                out_of_stock_products: Number(products.out_of_stock_products),
                low_stock_products: Number(products.low_stock_products),
                total_orders: Number(orders.total_orders),
                active_orders: Number(orders.active_orders),
                pending_orders: Number(orders.pending_orders),
                delivered_orders: Number(orders.delivered_orders),
                delivered_revenue: Number(orders.delivered_revenue),
                inventory_threshold: threshold,
                top_products: topProducts.map(item => ({
                    product_id: item.product_id,
                    product_name: item.product_name,
                    units_sold: Number(item.units_sold),
                    order_value: Number(item.order_value)
                }))
            });

        } catch (error) {
            console.error("Retailer analytics error:", error);

            res.status(500).json({
                error: "Unable to load retailer analytics."
            });
        }
    }
);


// ==========================================
// SMART INVENTORY ALERTS API
// ==========================================

app.get(
    "/api/retailer/inventory-alerts",
    authenticateRetailer,
    async (req, res) => {
        const retailerId = Number(req.user.id);
        const threshold = Number(req.query.threshold ?? 5);

        if (
            !Number.isInteger(threshold) ||
            threshold < 1 ||
            threshold > 1000
        ) {
            return res.status(400).json({
                error: "Threshold must be between 1 and 1000."
            });
        }

        try {
            const [products] = await db.promise().execute(
                `SELECT id, name, category, price, stock
                 FROM products
                 WHERE retailer_id = ? AND stock <= ?
                 ORDER BY stock ASC, name ASC`,
                [retailerId, threshold]
            );

            res.json({
                threshold,
                total_alerts: products.length,
                alerts: products.map(product => ({
                    id: Number(product.id),
                    name: product.name,
                    category: product.category,
                    price: Number(product.price),
                    stock: Number(product.stock),
                    alert_type:
                        Number(product.stock) === 0
                            ? "out_of_stock"
                            : "low_stock"
                }))
            });

        } catch (error) {
            console.error("Inventory alerts error:", error);

            res.status(500).json({
                error: "Unable to load inventory alerts."
            });
        }
    }
);

app.get("/api/retailer/orders", authenticateRetailer, async (req, res) => {
    try {
        const [orders] = await db.promise().execute(
            `SELECT o.id AS order_id, o.retailer_id, r.shop_name,
                    o.customer_name, o.customer_email, o.customer_phone,
                    o.delivery_address, o.total_amount, o.status,
                    o.created_at, o.updated_at
             FROM orders o
             JOIN retailers r ON r.id = o.retailer_id
             WHERE o.retailer_id = ?
             ORDER BY o.created_at DESC, o.id DESC`,
            [Number(req.user.id)]
        );
        return res.json(await attachItemsToOrders(orders));
    } catch (error) {
        console.error("Fetch retailer orders error:", error);
        return res.status(500).json({ error: "Unable to load retailer orders." });
    }
});



app.patch(
    "/api/retailer/orders/:id/status",
    authenticateRetailer,
    async (req, res) => {
        const orderId = req.params.id;
        const retailerId = Number(req.user.id);
        const nextStatus = String(req.body.status || "").trim();

        if (!validPositiveId(orderId)) {
            return res.status(400).json({
                error: "Invalid order ID."
            });
        }

        if (!ORDER_STATUSES.has(nextStatus)) {
            return res.status(400).json({
                error: "Invalid order status."
            });
        }

        let connection;

        try {
            connection = await db.promise().getConnection();

            await connection.beginTransaction();

            // Lock the order to prevent duplicate processing.
            const [orderRows] = await connection.execute(
                `SELECT id, status
                 FROM orders
                 WHERE id = ? AND retailer_id = ?
                 FOR UPDATE`,
                [Number(orderId), retailerId]
            );

            if (orderRows.length === 0) {
                const error = new Error("Order not found.");
                error.statusCode = 404;
                throw error;
            }

            const currentStatus = orderRows[0].status;

            // Validate the requested status transition.
            if (
                !ORDER_STATUS_TRANSITIONS[currentStatus]?.includes(nextStatus)
            ) {
                const error = new Error(
                    `The order cannot move from '${currentStatus}' to '${nextStatus}'.`
                );

                error.statusCode = 409;
                throw error;
            }

            const stockChanges = [];
            const skippedProducts = [];

            let stockAction = "none";

            // DEDUCT STOCK WHEN ORDER IS ACCEPTED.
            if (nextStatus === "accepted") {

                const [items] = await connection.execute(
                    `SELECT product_id, product_name, quantity
                     FROM order_items
                     WHERE order_id = ?
                     ORDER BY product_id ASC
                     FOR UPDATE`,
                    [Number(orderId)]
                );

                if (items.length === 0) {
                    const error = new Error("Order contains no products.");
                    error.statusCode = 409;
                    throw error;
                }

                for (const item of items) {

                    if (item.product_id === null) {
                        const error = new Error(
                            `${item.product_name} is no longer available.`
                        );
                        error.statusCode = 409;
                        throw error;
                    }

                    const productId = Number(item.product_id);
                    const quantity = Number(item.quantity);

                    const [products] = await connection.execute(
                        `SELECT id, name, stock
                         FROM products
                         WHERE id = ?
                         FOR UPDATE`,
                        [productId]
                    );

                    if (products.length === 0) {
                        const error = new Error(
                            `${item.product_name} no longer exists.`
                        );
                        error.statusCode = 409;
                        throw error;
                    }

                    const product = products[0];
                    const availableStock = Number(product.stock);

                    if (
                        !Number.isInteger(quantity) ||
                        quantity < 1 ||
                        availableStock < quantity
                    ) {
                        const error = new Error(
                            `Insufficient stock for ${product.name}. Available: ${availableStock}, Requested: ${quantity}.`
                        );

                        error.statusCode = 409;
                        throw error;
                    }

                    const [updateResult] = await connection.execute(
                        `UPDATE products
                         SET stock = stock - ?
                         WHERE id = ? AND stock >= ?`,
                        [quantity, productId, quantity]
                    );

                    if (updateResult.affectedRows !== 1) {
                        const error = new Error(
                            `Stock update failed for ${product.name}.`
                        );
                        error.statusCode = 409;
                        throw error;
                    }

                    stockChanges.push({
                        product_id: productId,
                        product_name: product.name,
                        ordered_quantity: quantity,
                        remaining_stock: availableStock - quantity
                    });
                }

                stockAction = "deducted";
            }

            // RESTORE STOCK WHEN AN ACCEPTED ORDER IS CANCELLED.
            if (
                nextStatus === "cancelled" &&
                [
                    "accepted",
                    "preparing",
                    "ready_for_pickup"
                ].includes(currentStatus)
            ) {

                const [items] = await connection.execute(
                    `SELECT product_id, product_name, quantity
                     FROM order_items
                     WHERE order_id = ?
                     ORDER BY product_id ASC
                     FOR UPDATE`,
                    [Number(orderId)]
                );

                for (const item of items) {

                    if (item.product_id === null) {
                        skippedProducts.push(item.product_name);
                        continue;
                    }

                    const productId = Number(item.product_id);
                    const quantity = Number(item.quantity);

                    const [products] = await connection.execute(
                        `SELECT id, name, stock
                         FROM products
                         WHERE id = ?
                         FOR UPDATE`,
                        [productId]
                    );

                    if (products.length === 0) {
                        skippedProducts.push(item.product_name);
                        continue;
                    }

                    const product = products[0];

                    await connection.execute(
                        `UPDATE products
                         SET stock = stock + ?
                         WHERE id = ?`,
                        [quantity, productId]
                    );

                    stockChanges.push({
                        product_id: productId,
                        product_name: product.name,
                        restored_quantity: quantity,
                        updated_stock: Number(product.stock) + quantity
                    });
                }

                stockAction = "restored";
            }

            // Update the order only after inventory changes succeed.
            const [statusResult] = await connection.execute(
                `UPDATE orders
                 SET status = ?
                 WHERE id = ?
                 AND retailer_id = ?
                 AND status = ?`,
                [
                    nextStatus,
                    Number(orderId),
                    retailerId,
                    currentStatus
                ]
            );

            if (statusResult.affectedRows !== 1) {
                const error = new Error("Order status update failed.");
                error.statusCode = 409;
                throw error;
            }

            await connection.commit();

            return res.json({
                message: "Order status updated successfully.",
                order_id: Number(orderId),
                previous_status: currentStatus,
                status: nextStatus,
                stock_adjustment: {
                    action: stockAction,
                    items: stockChanges,
                    skipped_products: skippedProducts
                }
            });

        } catch (error) {

            if (connection) {
                try {
                    await connection.rollback();
                } catch (rollbackError) {
                    console.error("Rollback error:", rollbackError);
                }
            }

            console.error("Update order status error:", error);

            return res.status(error.statusCode || 500).json({
                error: error.statusCode
                    ? error.message
                    : "Unable to update order status."
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }
    }
);



// Customer wishlist
app.get("/api/wishlist", authenticateCustomer, async (req, res) => {
    try {
        const [rows] = await db.promise().execute(
            `SELECT p.id, p.retailer_id, p.name, p.description,
                    p.name_en, p.name_te, p.description_en, p.description_te,
                    p.price, p.category, p.image_url, p.stock,
                    r.shop_name, r.whatsapp_number, w.created_at AS added_at
             FROM wishlist_items w
             JOIN products p ON p.id = w.product_id
             JOIN retailers r ON r.id = p.retailer_id
             WHERE w.user_id = ?
             ORDER BY w.created_at DESC`,
            [Number(req.user.id)]
        );
        return res.json(rows);
    } catch (error) {
        console.error("Fetch wishlist error:", error);
        return res.status(500).json({ error: "Unable to load wishlist." });
    }
});

app.post("/api/wishlist/:productId", authenticateCustomer, async (req, res) => {
    const productId = req.params.productId;
    if (!validPositiveId(productId)) return res.status(400).json({ error: "Invalid product ID." });
    try {
        const [products] = await db.promise().execute(
            "SELECT id FROM products WHERE id = ?",
            [Number(productId)]
        );
        if (!products.length) return res.status(404).json({ error: "Product not found." });

        await db.promise().execute(
            "INSERT IGNORE INTO wishlist_items (user_id, product_id) VALUES (?, ?)",
            [Number(req.user.id), Number(productId)]
        );
        return res.status(201).json({ message: "Product saved to wishlist." });
    } catch (error) {
        console.error("Add wishlist item error:", error);
        return res.status(500).json({ error: "Unable to save product to wishlist." });
    }
});

app.delete("/api/wishlist/:productId", authenticateCustomer, async (req, res) => {
    const productId = req.params.productId;
    if (!validPositiveId(productId)) return res.status(400).json({ error: "Invalid product ID." });
    try {
        await db.promise().execute(
            "DELETE FROM wishlist_items WHERE user_id = ? AND product_id = ?",
            [Number(req.user.id), Number(productId)]
        );
        return res.json({ message: "Product removed from wishlist." });
    } catch (error) {
        console.error("Remove wishlist item error:", error);
        return res.status(500).json({ error: "Unable to remove product from wishlist." });
    }
});

// Public ratings/reviews display. Each account can leave one review per product.
app.get("/api/products/:id/reviews", async (req, res) => {
    const productId = req.params.id;
    if (!validPositiveId(productId)) return res.status(400).json({ error: "Invalid product ID." });
    try {
        const [summaryRows] = await db.promise().execute(
            "SELECT COALESCE(AVG(rating), 0) AS average_rating, COUNT(*) AS review_count FROM reviews WHERE product_id = ?",
            [Number(productId)]
        );
        const [reviews] = await db.promise().execute(
            `SELECT rv.id, rv.rating, rv.review_text,
                    rv.created_at, rv.updated_at, u.name AS customer_name
             FROM reviews rv
             JOIN users u ON u.id = rv.user_id
             WHERE rv.product_id = ?
             ORDER BY rv.created_at DESC`,
            [Number(productId)]
        );
        return res.json({
            average_rating: Number(Number(summaryRows[0].average_rating).toFixed(1)),
            review_count: Number(summaryRows[0].review_count),
            reviews
        });
    } catch (error) {
        console.error("Fetch product reviews error:", error);
        return res.status(500).json({ error: "Unable to load product reviews." });
    }
});

app.get("/api/my-reviews", authenticateCustomer, async (req, res) => {
    try {
        const [reviews] = await db.promise().execute(
            `SELECT rv.id, rv.product_id, p.name AS product_name,
                    rv.rating, rv.review_text, rv.created_at, rv.updated_at
             FROM reviews rv
             JOIN products p ON p.id = rv.product_id
             WHERE rv.user_id = ?
             ORDER BY rv.updated_at DESC`,
            [Number(req.user.id)]
        );
        return res.json(reviews);
    } catch (error) {
        console.error("Fetch my reviews error:", error);
        return res.status(500).json({ error: "Unable to load your reviews." });
    }
});

app.post("/api/products/:id/reviews", authenticateCustomer, async (req, res) => {
    const productId = req.params.id;
    const rating = Number(req.body.rating);
    const reviewText = String(req.body.review_text || "").trim();

    if (!validPositiveId(productId)) return res.status(400).json({ error: "Invalid product ID." });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Rating must be an integer from 1 to 5." });
    }
    if (reviewText.length < 2 || reviewText.length > 1000) {
        return res.status(400).json({ error: "Review must contain 2–1000 characters." });
    }

    try {
        const [purchases] = await db.promise().execute(
            `SELECT oi.id
             FROM order_items oi
             JOIN orders o ON o.id = oi.order_id
             WHERE o.user_id = ? AND oi.product_id = ? AND o.status = 'delivered'
             LIMIT 1`,
            [Number(req.user.id), Number(productId)]
        );
        if (!purchases.length) {
            return res.status(403).json({ error: "You can review this product after one of your orders is marked delivered." });
        }

        await db.promise().execute(
            `INSERT INTO reviews (user_id, product_id, rating, review_text)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
                rating = VALUES(rating),
                review_text = VALUES(review_text),
                updated_at = CURRENT_TIMESTAMP`,
            [Number(req.user.id), Number(productId), rating, reviewText]
        );
        return res.status(201).json({ message: "Your review has been saved." });
    } catch (error) {
        console.error("Save review error:", error);
        return res.status(500).json({ error: "Unable to save your review." });
    }
});

app.delete("/api/products/:id/reviews", authenticateCustomer, async (req, res) => {
    const productId = req.params.id;
    if (!validPositiveId(productId)) return res.status(400).json({ error: "Invalid product ID." });
    try {
        await db.promise().execute(
            "DELETE FROM reviews WHERE user_id = ? AND product_id = ?",
            [Number(req.user.id), Number(productId)]
        );
        return res.json({ message: "Your review has been removed." });
    } catch (error) {
        console.error("Remove review error:", error);
        return res.status(500).json({ error: "Unable to remove your review." });
    }
});


// ===============================
// 404 HANDLER
// ===============================

app.use(
    (req, res) => {
        res.status(404).json({
            error:
                "API endpoint not found."
        });
    }
);

// ===============================
// GLOBAL ERROR HANDLER
// ===============================

app.use(
    (
        err,
        req,
        res,
        next
    ) => {
        console.error(
            "Unhandled server error:",
            err
        );

        if (res.headersSent) {
            return next(err);
        }

        res.status(500).json({
            error:
                "Internal server error."
        });
    }
);

// ===============================
// START SERVER
// ===============================

app.listen(
    PORT,
    () => {
        console.log(
            "API routes loaded!"
        );

        console.log(
            `Server running on http://localhost:${PORT}`
        );
    }
);