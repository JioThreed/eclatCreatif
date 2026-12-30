/** Envoi d'une photo depuis le navigateur vers le back-office. */

// Largeur et hauteur maximales d'une photo, en pixels
const MAX_SIDE = 1600;

/**
 * Réduit une photo dans le navigateur avant de l'envoyer.
 * Les photos de téléphone sont trop lourdes pour être envoyées telles quelles.
 */
async function shrinkImage(file: File) {
  // Lit la photo, dans le bon sens
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });

  // Rapport de réduction : 1 si la photo est déjà assez petite
  const scale = Math.min(
    1,
    MAX_SIDE / Math.max(bitmap.width, bitmap.height)
  );

  // Dessine la photo réduite sur une toile invisible
  const canvas = document.createElement("canvas");

  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("CANVAS_UNAVAILABLE");
  }

  // Le format JPEG n'a pas de transparence : on met un fond blanc, sinon il serait noir
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  // Transforme la toile en fichier JPEG
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("CANVAS_EMPTY"));
        }
      },
      "image/jpeg",
      0.88
    );
  });
}

/** Envoie une photo et renvoie son adresse sur le site. */
export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();

  body.set("file", await shrinkImage(file), "photo.jpg");

  const response = await fetch("/api/admin/media/upload", {
    method: "POST",
    body,
  });

  const data = await response.json();

  if (!response.ok || !data.path) {
    throw new Error("UPLOAD_FAILED");
  }

  return data.path;
}
