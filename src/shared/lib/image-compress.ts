const MAX_FILE_BYTES = 8 * 1024 * 1024;

/**
 * Lê uma imagem escolhida pelo usuário, reduz para no máximo `maxSize` px
 * e devolve um data URL JPEG leve (cabe no armazenamento do navegador).
 * Só funciona no navegador.
 */
export async function fileToCompressedDataUrl(file: File, maxSize = 1200, quality = 0.82): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Selecione um arquivo de imagem (PNG, JPG ou WebP).');
  if (file.size > MAX_FILE_BYTES) throw new Error('A imagem deve ter no máximo 8 MB.');

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Não foi possível ler esta imagem. Tente PNG, JPG ou WebP.');
  }

  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Seu navegador não conseguiu processar a imagem.');
  ctx.fillStyle = '#fff'; // evita fundo preto em PNG transparente
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return canvas.toDataURL('image/jpeg', quality);
}
