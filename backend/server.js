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
