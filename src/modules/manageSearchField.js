export const manageSearchField = (isDisabled) => {
  const inputSearch = document.querySelector(".main__header-search");
  if (isDisabled) {
    inputSearch.disabled = true;
    inputSearch.value = "";
    inputSearch.placeholder = "[ CONNECTING... ]";
  } else {
    inputSearch.disabled = false;
    inputSearch.value = "";
    inputSearch.placeholder = "[ SCAN-REGION... ]";
  }
};
