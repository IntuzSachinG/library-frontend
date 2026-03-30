"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export const useSearchQuery = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // const sortBy = searchParams.get("sortBy") || "created_at";
  const sortField = searchParams.get("sort_by") || "created_at";
  const order = searchParams.get("order") || "DESC";
  const search = searchParams.get("search") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [searchInput, setSearchInput] = useState(search);

  const isNavigateRef = useRef(false);

  const updateUrl = (
    newParams: Record<string, string | number | null>,
    method: "push" | "replace" = "push",
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value.toString());
      else params.delete(key);
    });

    // router.push(`${pathname}?${params.toString()}`);
    const url = `${pathname}?${params.toString()}`;

    if (method === "replace") {
      router.replace(url);
    } else {
      router.push(url);
    }
  };

  useEffect(() => {
    isNavigateRef.current = true;
    setSearchInput(search);
    const timer = setTimeout(() => {
      isNavigateRef.current = false;
    }, 100);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (isNavigateRef.current) return;
      if (searchInput.length === 0 || searchInput.length >= 3) {
        if (searchInput !== search) {
          updateUrl({ search: searchInput, page: 1 }, "replace");
        }
      }
    }, 500);

    return () => clearTimeout(delay);
    // }, [searchInput, search]);
  }, [searchInput]);

  return {
    search,
    page,
    searchInput,
    setSearchInput,
    updateUrl,
    // sortBy,
    sortField,
    order,
  };
};
