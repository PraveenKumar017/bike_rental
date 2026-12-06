import bikesData from "../data/bikes.json";

export const bikes = bikesData.bikes || [];

export function getBikeById(id) {
  const numericId = Number(id);
  return bikes.find((b) => b.id === numericId) || null;
}

export function isBikeAvailable(bike) {
  return bike && bike.availability === "available";
}

export function getAvailableBikes() {
  return bikes.filter((b) => isBikeAvailable(b));
}

export function filterBikes(list, filters = {}) {
  let result = list;

  if (filters.category && filters.category !== "All Bikes") {
    result = result.filter((b) => b.category === filters.category);
  }
  if (filters.fuelType && filters.fuelType !== "All") {
    result = result.filter((b) => b.fuelType === filters.fuelType);
  }
  if (filters.brand && filters.brand !== "All Brands") {
    result = result.filter((b) => b.brand === filters.brand);
  }
  if (filters.availability && filters.availability !== "available") {
    result = result.filter((b) => b.availability === filters.availability);
  }
  if (filters.maxPrice) {
    result = result.filter((b) => b.hourlyPrice <= Number(filters.maxPrice));
  }
  if (filters.minPrice) {
    result = result.filter((b) => b.hourlyPrice >= Number(filters.minPrice));
  }
  return result;
}

export function sortBikes(list, sortBy = "popularity") {
  const arr = [...list];
  switch (sortBy) {
    case "Price: Low to High":
      return arr.sort((a, b) => (a.hourlyPrice || 0) - (b.hourlyPrice || 0));
    case "Price: High to Low":
      return arr.sort((a, b) => (b.hourlyPrice || 0) - (a.hourlyPrice || 0));
    case "Popularity":
      return arr.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    default:
      return arr.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }
}

export function getBrands(list) {
  const set = new Set();
  list.forEach((b) => set.add(b.brand));
  return ["All Brands", ...Array.from(set).sort()];
}
