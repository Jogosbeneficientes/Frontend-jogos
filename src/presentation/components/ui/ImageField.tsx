'use client';

import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { fileToCompressedDataUrl } from '@/shared/lib/image-compress';
import { useToast } from '@/presentation/providers/ToastProvider';

interface ImageFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  hint?: string;
}

export function ImageField({ name, label, value, onChange, hint }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const toast = useToast();

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setProcessing(true);
    try {
      onChange(await fileToCompressedDataUrl(file));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível carregar a imagem.');
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="field">
      <span className="form-label"><span className="field-label">{label}</span></span>
      <div className={value ? 'image-field has-image' : 'image-field'}>
        {value ? (
          <img src={value} alt="Pré-visualização da imagem escolhida" />
        ) : (
          <div className="image-field-empty"><ImagePlus size={26} /><span>Nenhuma imagem selecionada</span></div>
        )}
        <div className="image-field-actions">
          <button type="button" className="btn btn-outline-dark" disabled={processing} onClick={() => inputRef.current?.click()}>
            <ImagePlus size={15} /> {processing ? 'Processando…' : value ? 'Trocar imagem' : 'Escolher imagem'}
          </button>
          {value && (
            <button type="button" className="btn btn-ghost-danger" onClick={() => onChange('')}>
              <Trash2 size={15} /> Remover
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          id={`field-${name}`}
          name={name}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
      {hint && <small className="field-hint">{hint}</small>}
    </div>
  );
}
