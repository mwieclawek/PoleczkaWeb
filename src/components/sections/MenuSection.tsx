import React from "react";
import { getMenuData } from "@/lib/sanity-data";
import MenuSectionClient from "./MenuSectionClient";

export default async function MenuSection() {
  const data = await getMenuData();

  return <MenuSectionClient initialData={data} />;
}
