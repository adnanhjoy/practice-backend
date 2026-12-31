require("dotenv").config();

const required = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
};

module.exports = {
  mongoURI: required("MONGO_URI"),
  secretOrKey: required("JWT_SECRET"),
  sslStoreId: process.env.SSLCZ_STORE_ID,
  sslStorePassword: process.env.SSLCZ_STORE_PASSWORD,
  sslTemplateStoreId: process.env.SSLCZ_TEMPLATE_STORE_ID,
  sslTemplateStorePassword: process.env.SSLCZ_TEMPLATE_STORE_PASSWORD,
};
