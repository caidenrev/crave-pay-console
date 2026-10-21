import React from "react";

export type DocCategory = "Memulai" | "Integrasi" | "Referensi";

export interface DocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface DocPageData {
  slug: string;
  title: string;
  description: string;
  category: DocCategory;
  headings: DocHeading[];
  component: React.ComponentType;
}

export interface DocCategoryGroup {
  category: DocCategory;
  items: {
    slug: string;
    title: string;
    description: string;
  }[];
}
