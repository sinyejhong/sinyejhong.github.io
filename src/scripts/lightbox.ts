// Delegated listeners for every image lightbox on a page (see
// src/components/Lightbox.astro). A page that renders lightboxes loads this
// once: <script>import "../scripts/lightbox";</script>
// The page cannot scroll while a lightbox is open; on close the browser
// returns focus to the opener.
function open(opener: Element) {
    const dialog = document.getElementById(opener.getAttribute("data-lightbox") ?? "");
    if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
    // Until its onload: grey, or for the first photo the card's cover (data-thumb)
    for (const img of dialog.querySelectorAll("img"))
        if (!img.complete) img.style.background = img.dataset.thumb ? `url("${img.dataset.thumb}") center/contain no-repeat` : "#e5e7eb";
    dialog.showModal();
    document.body.style.overflow = "hidden";
}

document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const dialog = target.closest<HTMLDialogElement>("dialog.lightbox");
    if (dialog) {
        // The close button, or a pointer click on the backdrop: that click
        // lands on the <dialog> element itself, outside its box.
        const r = dialog.getBoundingClientRect();
        const onBackdrop =
            target === dialog &&
            e.detail > 0 &&
            (e.clientY < r.top ||
                e.clientY > r.bottom ||
                e.clientX < r.left ||
                e.clientX > r.right);
        if (onBackdrop || target.closest("[data-lightbox-close]")) {
            dialog.close();
        }
        return;
    }
    // A link inside an opener keeps working as a link
    const opener = target.closest("[data-lightbox]");
    const link = target.closest("a");
    if (opener && (!link || link === opener)) open(opener);
});

// Enter and Space on a focused opener that is not a <button> (a button
// turns them into a click by itself); Space must not scroll the page.
document.addEventListener("keydown", (e) => {
    const target = e.target;
    if (!(target instanceof Element) || e.repeat) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    if (target.matches("[data-lightbox]:not(button, a[href])")) {
        e.preventDefault();
        open(target);
    }
});

// A dialog's "close" event does not bubble: listen in the capture phase.
document.addEventListener(
    "close",
    (e) => {
        const target = e.target;
        if (
            target instanceof Element &&
            target.matches("dialog.lightbox") &&
            !document.querySelector("dialog.lightbox[open]")
        ) {
            document.body.style.overflow = "";
        }
    },
    true,
);
