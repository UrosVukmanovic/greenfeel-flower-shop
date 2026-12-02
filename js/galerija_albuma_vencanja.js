"use strict";

const cardFolder = "Kartice vencanja slike";
const weddingAlbums = [
    {
        title: "Smokvica",
        date: "19.10.2025.",
        folder: "19.10.2025_svadba smokvica",
        cover: "19.10.2025_svadba smokvica kartica.JPG",
        images: [
            "IMG_4244.jpeg",
            "IMG_4261.jpeg",
            "IMG_4263.jpeg",
            "IMG_4265.jpeg",
            "IMG_4269.jpeg",
            "IMG_4283.jpeg",
            "IMG_4284.jpeg",
            "IMG_4287.jpeg",
            "IMG_4320.jpeg",
            "IMG_4334.jpeg",
            "IMG_4363.jpeg",
            "IMG_5408.JPG",
            "IMG_5409.jpg",
            "IMG_5410.JPG",
            "IMG_5411.JPG",
            "IMG_5412.JPG",
            "IMG_5413.JPG",
            "IMG_5414.JPG",
            "IMG_5415.JPG",
            "IMG_5416.JPG",
            "IMG_5423.jpg",
            "IMG_5424.jpg"
        ]
    },
    {
        title: "Gardoš — Uroš i Tamara",
        date: "26.6.2026.",
        folder: "26.6.2026_svadba gardos uros tamara",
        cover: "26.6.2026_svadba gardos uros tamara_kartica.JPG",
        images: [
            "IMG_0004.JPG",
            "IMG_0023.JPG",
            "IMG_0646.JPG",
            "IMG_0647.JPG",
            "IMG_0649.JPG",
            "IMG_0651.JPG",
            "IMG_0653.JPG",
            "IMG_0655.JPG",
            "IMG_0656.JPG",
            "IMG_0670.JPG",
            "IMG_0671.JPG",
            "IMG_0672.JPG",
            "IMG_0673.JPG",
            "IMG_0674.JPG",
            "IMG_0675.JPG",
            "IMG_0676.JPG",
            "IMG_0677.JPG",
            "IMG_0678.JPG",
            "IMG_0679.JPG",
            "IMG_0680.JPG",
            "IMG_0681.JPG",
            "IMG_0683.JPG",
            "IMG_0684.JPG",
            "IMG_9992.JPG",
            "MVEF2245.JPG",
            "d349ac0c-2e43-4f56-99b5-678444be252b.png"
        ]
    },
    {
        title: "Radison — Vanja i Ana",
        date: "28.9.2025.",
        folder: "28.9.2025_svadba radison vanja ana",
        cover: "28.9.2025_svadba radison vanja ana_kartica.jpeg",
        images: [
            "0BBF384A-263A-413B-AF24-BEAD2258C1F7.jpeg",
            "0C884FDF-6F6F-4B23-9E9C-6FA089BB8A48.jpeg",
            "4E544F8F-A526-4201-A1C8-B1D87312D0F4.jpeg",
            "IMG_1448.jpeg",
            "IMG_1450.jpeg",
            "IMG_2890.jpeg",
            "IMG_2910.jpeg",
            "IMG_2912.jpeg",
            "IMG_2926.jpeg",
            "IMG_2994.jpeg",
            "IMG_2996.jpeg",
            "IMG_2998.jpeg",
            "IMG_3028.jpeg",
            "IMG_3063.jpeg",
            "IMG_3067.jpeg",
            "IMG_3093.jpeg",
            "IMG_3150.jpeg",
            "IMG_3161.jpeg",
            "IMG_3177.jpeg",
            "IMG_3182.jpeg",
            "IMG_3183.jpeg",
            "IMG_3196.jpeg",
            "IMG_3229.jpeg",
            "IMG_3239.jpeg",
            "IMG_5188.jpeg",
            "IMG_5189.jpeg",
            "IMG_5190.jpeg",
            "IMG_5191.jpeg",
            "IMG_5192.jpeg",
            "IMG_5193.jpeg",
            "IMG_5194.jpeg",
            "IMG_5195.jpeg",
            "IMG_5196.jpeg",
            "IMG_5197.jpeg",
            "IMG_5198.jpeg",
            "IMG_5199.jpeg",
            "IMG_5200.jpeg",
            "IMG_5202.jpeg",
            "IMG_5203.jpeg",
            "IMG_5204.jpeg",
            "IMG_5205.jpeg",
            "IMG_5206.jpeg",
            "IMG_5207.jpeg",
            "IMG_5208.jpeg",
            "IMG_5209.jpeg",
            "IMG_5210.jpeg",
            "IMG_5211.jpeg",
            "IMG_5212.jpeg",
            "IMG_5213.jpeg",
            "IMG_5214.jpeg",
            "IMG_5234.jpeg",
            "IMG_5235.jpeg",
            "IMG_5239.jpeg",
            "IMG_5242.jpeg"
        ]
    },
    {
        title: "Beška Hill",
        date: "20.9.2025.",
        folder: "20.9.2025_svadba_beska hill",
        cover: "20.9.2025_svadba_beska hill_kartica.jpeg",
        images: [
            "IMG_2605.jpeg",
            "IMG_2618.jpeg",
            "IMG_2626.jpeg",
            "IMG_2629.jpeg",
            "IMG_2641.jpeg",
            "IMG_2644.jpeg",
            "IMG_2657.jpeg",
            "IMG_2659.jpeg",
            "IMG_2674.jpeg",
            "IMG_2677.jpeg",
            "IMG_2678.jpeg",
            "IMG_2686.jpeg"
        ]
    },
    {
        title: "Bidermajeri",
        folder: "bidermajer",
        cover: "Bidermajer kartica.JPG",
        images: [
            "DSC01888.jpg",
            "DSC01895.jpg",
            "DSC01900.jpg",
            "IMG_4245.jpeg"
        ]
    }
];

const cardContainer = document.getElementById("weddingAlbumCards");
const modalElement = document.getElementById("weddingGalleryModal");
const modalTitle = document.getElementById("weddingGalleryTitle");
const modalImage = document.getElementById("weddingGalleryImage");
const modalCaption = document.getElementById("weddingGalleryCaption");
const counter = document.getElementById("weddingGalleryCounter");
const previousButton = document.getElementById("weddingGalleryPrevious");
const nextButton = document.getElementById("weddingGalleryNext");

if (
    !(cardContainer instanceof HTMLElement) ||
    !(modalElement instanceof HTMLElement) ||
    !(modalTitle instanceof HTMLElement) ||
    !(modalImage instanceof HTMLImageElement) ||
    !(modalCaption instanceof HTMLElement) ||
    !(counter instanceof HTMLElement) ||
    !(previousButton instanceof HTMLButtonElement) ||
    !(nextButton instanceof HTMLButtonElement)
) {
    throw new Error("Nedostaju elementi potrebni za galeriju albuma venčanja.");
}

const galleryModal = bootstrap.Modal.getOrCreateInstance(modalElement);
let activeAlbum = null;
let activeImageIndex = 0;
let touchStart = null;

function imagePath(folder, filename) {
    const encodedFolder = folder.split("/").map(encodeURIComponent).join("/");
    return `../slike_cvecara/Prilike/svadbe/${encodedFolder}/${encodeURIComponent(filename)}`;
}

function showImage(index) {
    if (!activeAlbum) {
        throw new Error("Galerija nije izabrana.");
    }

    activeImageIndex = (index + activeAlbum.images.length) % activeAlbum.images.length;
    const filename = activeAlbum.images[activeImageIndex];
    modalImage.src = imagePath(activeAlbum.folder, filename);
    modalImage.alt = activeAlbum.title === "Bidermajeri"
        ? `Bidermajer, fotografija ${activeImageIndex + 1}`
        : `Fotografija sa venčanja: ${activeAlbum.title}, ${activeImageIndex + 1}`;
    modalCaption.textContent = `${activeAlbum.title} — fotografija ${activeImageIndex + 1} od ${activeAlbum.images.length}`;
    counter.textContent = `${activeImageIndex + 1} / ${activeAlbum.images.length}`;
    previousButton.setAttribute("aria-label", `Prethodna fotografija, ${activeImageIndex + 1} od ${activeAlbum.images.length}`);
    nextButton.setAttribute("aria-label", `Sledeća fotografija, ${activeImageIndex + 1} od ${activeAlbum.images.length}`);
}

function openAlbum(album) {
    activeAlbum = album;
    activeImageIndex = 0;
    modalTitle.textContent = album.title;
    showImage(activeImageIndex);
    galleryModal.show();
}

weddingAlbums.forEach((album) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "wedding-album-card";
    card.setAttribute("aria-label", `Otvori galeriju: ${album.date ? `${album.date} ` : ""}${album.title}, ${album.images.length} fotografija`);

    const cover = document.createElement("img");
    cover.className = "wedding-album-cover";
    cover.src = imagePath(cardFolder, album.cover);
    cover.alt = "";
    cover.loading = "lazy";
    cover.decoding = "async";

    const copy = document.createElement("span");
    copy.className = "wedding-album-copy";

    if (album.date) {
        const date = document.createElement("span");
        date.className = "wedding-album-date";
        date.textContent = album.date;
        copy.append(date);
    }

    const title = document.createElement("span");
    title.className = "wedding-album-title";
    title.textContent = album.title;

    const count = document.createElement("span");
    count.className = "wedding-album-count";
    count.textContent = `${album.images.length} fotografija`;

    const action = document.createElement("span");
    action.className = "wedding-album-action";
    action.setAttribute("aria-hidden", "true");
    action.textContent = "›";

    copy.append(title, count);
    card.append(cover, copy, action);
    card.addEventListener("click", () => openAlbum(album));
    cardContainer.append(card);
});

previousButton.addEventListener("click", () => showImage(activeImageIndex - 1));
nextButton.addEventListener("click", () => showImage(activeImageIndex + 1));

modalElement.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showImage(activeImageIndex - 1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showImage(activeImageIndex + 1);
    }
});

modalImage.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) {
        touchStart = null;
        return;
    }

    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });

modalImage.addEventListener("touchend", (event) => {
    if (!touchStart || event.changedTouches.length !== 1) {
        touchStart = null;
        return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    touchStart = null;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
        return;
    }

    showImage(activeImageIndex + (deltaX < 0 ? 1 : -1));
}, { passive: true });

modalImage.addEventListener("touchcancel", () => {
    touchStart = null;
}, { passive: true });

modalImage.addEventListener("error", () => {
    modalCaption.textContent = `Fotografija ${activeImageIndex + 1} nije mogla da se učita.`;
});
