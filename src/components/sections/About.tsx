import React from "react";
import { getAboutData } from "@/lib/sanity-data";
import AboutClient from "./AboutClient";

export default async function About() {
  const data = await getAboutData();

  return <AboutClient initialData={data} />;
}
