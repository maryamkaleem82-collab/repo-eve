let selectedImage = null;

document.getElementById("imageInput").addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
        selectedImage = reader.result;
        document.getElementById("previewImage").src = selectedImage;
    };
    reader.readAsDataURL(file);
});

async function extractText() {
    if (!selectedImage) {
        alert("Please upload an image first!");
        return;
    }

    document.getElementById("resultText").innerText = "Processing... Please wait...";

    try {
        const base64Image = selectedImage.split(",")[1]; // remove data:image/... prefix

        const formData = new FormData();
        formData.append("base64Image", "data:image/png;base64," + base64Image);
        formData.append("language", "eng");
        formData.append("isOverlayRequired", "false");

        const response = await fetch("https://api.ocr.space/parse/image", {
            method: "POST",
            headers: {
                "apikey": "helloworld" // Free testing key
            },
            body: formData
        });

        const result = await response.json();

        if (result.ParsedResults && result.ParsedResults.length > 0) {
            document.getElementById("resultText").innerText =
                result.ParsedResults[0].ParsedText;
        } else {
            document.getElementById("resultText").innerText = "No text found!";
        }

    } catch (error) {
        document.getElementById("resultText").innerText = "Error extracting text!";
        console.error(error);
    }
}