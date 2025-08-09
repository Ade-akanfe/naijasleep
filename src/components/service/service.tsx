"use client";

import { Suspense } from "react";
import ServiceSectionHelper from "./service-helper";

const ServicePage = () => {
  return (
    <Suspense fallback="loading">
      <ServiceSectionHelper />
    </Suspense>
  );
};

export default ServicePage;
