
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const assetBase = `${import.meta.env.BASE_URL}assets/`;
const assetUrl = (path: string) => `url("${assetBase}${path}")`;

const root = document.documentElement;

// 首页背景
root.style.setProperty(
  "--home-bg-pc",
  assetUrl("bg/asset_bg_home_pc.webp")
);
root.style.setProperty(
  "--home-bg-mobile",
  assetUrl("bg/asset_bg_home_mobile.webp")
);

// 测试页 PC / Mobile 八组背景
for (let i = 1; i <= 8; i++) {
  const number = String(i).padStart(2, "0");

  root.style.setProperty(
    `--quiz-bg-pc-${number}`,
    assetUrl(`bg/asset_bg_test_pc_${number}.webp`)
  );

  root.style.setProperty(
    `--quiz-bg-mobile-${number}`,
    assetUrl(`bg/asset_bg_test_mobile_${number}.webp`)
  );
}

// 测试页插画
root.style.setProperty(
  "--quiz-progress-pc",
  assetUrl("illustrations/asset_illustrated_popover_test_questionmatrix_pc.png")
);

root.style.setProperty(
  "--quiz-progress-mobile",
  assetUrl("illustrations/asset_illustrated_popover_question_matrix_mobile.png")
);

root.style.setProperty(
  "--quiz-content-pc",
  assetUrl("illustrations/asset_illustrated_popover_test_content_pc.png")
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
