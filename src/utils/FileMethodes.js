import jsPDF from "jspdf";

// @Author Baligh ZOGHLAMI
/*
   * Converts an image file to a base64-encoded string.
   *
   * @param {File} file - The image file to be converted.
   * @param {Function} callback - A callback function to handle the result.
   *    It receives the base64-encoded string if successful, or `false` if there's an error.
*/
export function convertImageToBase64(file, callback) {
    const reader = new FileReader();
    // ??? List of allowed image types (JPEG, JPG, PNG)
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    // ??? Check if the file type is allowed
    if (!allowedTypes.includes(file.type)) {
        // ??? If not allowed, invoke the callback with false
        callback(false);
    } else {
        // ??? Read the contents of the file as data URL
        reader.readAsDataURL(file);
        reader.onload = () => {
            // ??? Get the base64-encoded string from the result
            const base64String = reader.result;
            // ??? Invoke the callback with the base64-encoded string
            callback(base64String);
        };
        reader.onerror = (error) => {
            // ??? error During the read operation
            callback(false);
        };
    }
}



export const downloadPdf = (user, profile) => {

    const doc = new jsPDF({
        format: "a4",
        orientation: 'landscape'
    });

    const content = document.getElementById("pdfContent")
    const contentWidth = content.offsetWidth;

    const pdfWidth = doc.internal.pageSize.getWidth();
    const scaleX = pdfWidth / contentWidth;
    doc.html(content, {
        async callback(doc) {
            await doc.save(`Teamwill CV - ${user.prenom} ${user.nom}`);
        },
        x: 0,
        y: 0,
        html2canvas: {
            scale: scaleX // - 0.0001 here
        },
    });
}