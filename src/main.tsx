
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const assetBase = `${import.meta.env.BASE_URL}assets/`;

document.documentElement.style.setProperty(
  "--asset-base",
  assetBase
);

document.documentElement.style.setProperty(
  "--home-bg-pc",
  `url("${assetBase}bg/asset_bg_home_pc.webp")`
);

document.documentElement.style.setProperty(
  "--home-bg-mobile",
  `url("${assetBase}bg/asset_bg_home_mobile.webp")`
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
