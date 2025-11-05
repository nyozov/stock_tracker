const express = require("express");
import { clerkMiddleware } from "@clerk/express";

const app = express();
const port = process.env.PORT || 3000;

app.use(clerkMiddleware());


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
