function openBook(book) {
    // Hide every excerpt and deselect every book
    document.querySelectorAll(".book-content").forEach(function (content) {
        content.style.display = "none";
    });
    document.querySelectorAll(".book").forEach(function (other) {
        other.classList.remove("selected-book");
        other.setAttribute("aria-expanded", "false");
    });

    // Show the chosen book's excerpt
    document.getElementById(book.getAttribute("aria-controls")).style.display = "block";
    book.classList.add("selected-book");
    book.setAttribute("aria-expanded", "true");
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".book").forEach(function (book) {
        book.addEventListener("click", function () {
            openBook(book);
        });
        book.addEventListener("keydown", function (evt) {
            if (evt.key === "Enter" || evt.key === " ") {
                evt.preventDefault(); // Keep the space bar from scrolling the page
                openBook(book);
            }
        });
    });

    openBook(document.getElementById("the-mouse-and-the-myth"));

    document.getElementById("copyright-year").textContent = new Date().getFullYear();
});
