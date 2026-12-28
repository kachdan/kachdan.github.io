import React from "react";
import ReactDOM from "react-dom/client";
import { AnalystPlatform, DesignSystemPlatform, FieldReportApp, NextUp, Page, PitchCountApp, Testimonials } from "./App";
import "./index.css";

// Every page in /work/ and /recommendations/ loads this file. data-page on the root says which one to show.
const cases: Record<string, () => React.JSX.Element> = {
  "analyst-platform": AnalystPlatform,
  "enterprise-design-system": DesignSystemPlatform,
  "designing-with-ai": PitchCountApp,
  "field-reporting-app": FieldReportApp,
};

const root = document.getElementById("root")!;
const page = root.dataset.page!;
const Case = cases[page];

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    {Case ? <Page back><Case /><NextUp id={page} /></Page> : <Page back><Testimonials /></Page>}
  </React.StrictMode>,
);
