import dotenv from 'dotenv'
dotenv.config()

const config = {
    user_db: process.env.USER_DB,
    host_db: process.env.HOST_DB,
    database_db: process.env.DATABASE_DB,
    password_db: process.env.PASSWORD_DB,
    port_db: process.env.PORT_DB,
    server_port: process.env.SERVER_PORT,
    rows_per_page: 10,
    saltRounds: 10,
    product_types: ['cactus', 'clavel', 'ficus', 'lirio'],
    select_fields_products: 'SELECT product.product_id as product_id, product.name as name, product.image as image, product_detail.price as price, product_detail.discount as discount, product_detail.stock as stock, product_detail.currency as currency, product_detail.description as description, product.product_type as type',
    access_control_allow_origin: process.env.ACCESS_CONTROL_ALLOW_ORIGIN,
    apiURL: process.env.API_URL,
    secret_key_jwt: process.env.SECRETKEY_JWT,
    secret_key_stripe: process.env.SECRETKEY_STRIPE,
    database_url: process.env.DATABASE_URL
}

export default config