let isFiltered = false;
let sortOption = "";
let filterOption = {};

export const setIsFiltered = (value) => {
  isFiltered = value;
};

export const getIsFiltered = () => isFiltered;

export const setSortOptionAPI = (value) => {
  sortOption = value;
};

export const getSortOptionAPI = () => sortOption;

export const setFilterOptionAPI = (value) => {
  filterOption = { ...filterOption, ...value };
};

export const getFilterOptionAPI = () => filterOption;

export const clearFilterOptionAPI = () => {
  filterOption = {};
};
