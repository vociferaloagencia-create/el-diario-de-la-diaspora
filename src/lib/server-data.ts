import { cache } from "react";
import { getCategories, getSiteSettings } from "./firestore";

export const getCachedSiteSettings = cache(getSiteSettings);
export const getCachedCategories = cache(getCategories);
