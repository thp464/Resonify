// Base URL for backend API
// Reads from .env file, falls back to localhost


// ========================================
// Global Variables for Filtering
// ========================================

let isFiltered = false;
let sortOption = "";
let filterOption = {};
let sortDirection = "asc";

export const setIsFiltered = (value) => {
  isFiltered = value;
}

export const getIsFiltered = () => {
  return isFiltered;
}

export const setSortOptionAPI= (value) => {
  sortOption = value;
}

export const getSortOptionAPI = () => {
  return sortOption;
}

export const setFilterOptionAPI = (value) => {
  filterOption = { 
    ...filterOption,   
    ...value           
  };
};

export const getFilterOptionAPI = () => {
  return filterOption;
}


export const clearFilterOptionAPI = () => {
  filterOption = {};
};
