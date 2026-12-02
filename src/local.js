import app from "./app.js";

app.listen(process.env.PORT || 3000, () => {
  console.log(`ScanFind Ads API listening on port ${process.env.PORT || 3000}`);
});
