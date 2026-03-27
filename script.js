let selectedFile = null;

const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

// Click upload
dropZone.onclick = () => fileInput.click();

// File select
fileInput.onchange = (e) => handleFile(e.target.files[0]);

// Drag events
dropZone.ondragover = (e) => {
    e.preventDefault();
    dropZone.style.background = "#1e293b";
};

dropZone.ondragleave = () => {
    dropZone.style.background = "transparent";
};

dropZone.ondrop = (e) => {
    e.preventDefault();
    dropZone.style.background = "transparent";
    handleFile(e.dataTransfer.files[0]);
};

function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) {
        alert("Please upload an image!");
        return;
    }

    selectedFile = file;

    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);

    preview.innerHTML = "";
    preview.appendChild(img);
}

function cleanImage() {
    if (!selectedFile) {
        alert("Upload an image first!");
        return;
    }

    const img = new Image();

    img.onload = function () {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "cleaned-image.png";
            a.click();
        }, "image/png");
    };

    img.src = URL.createObjectURL(selectedFile);
}