require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/error.middleware");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/menu", require("./routes/menu.routes"));
app.use("/api/orders", require("./routes/order.routes"));


app.use(errorHandler);

app.listen(process.env.PORT || 5000, () =>
  console.log("🚀 Server running")
);
