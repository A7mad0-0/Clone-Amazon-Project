export function searchURL() {
  document.querySelector(".js-search-button").addEventListener("click", () => {
    const searchInput = document.querySelector(".js-search-bar").value;

    window.location.href = `amazon.html?search=${searchInput}`;
  });
}
