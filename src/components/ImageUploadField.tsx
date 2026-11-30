import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { imagesApi, optimizeImageUrl } from '../services/api.ts';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  folder: 'sociology-thinkers' | 'sociology-topics';
  onChange: (imageUrl: string, imageFileId?: string) => void;
  helperText?: string;
}

export function ImageUploadField({
  label,
  value,
  folder,
  onChange,
  helperText = 'PNG, JPG, WEBP, or GIF up to 5 MB · Stored via ImageKit',
}: ImageUploadFieldProps) {
  const { token, hasPermission, openAuthModal } = useAuth();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const safePreview = optimizeImageUrl(value, { width: 320, height: 220 });

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!token) {
      openAuthModal('Please sign in to upload archival images to ImageKit.');
      return;
    }

    if (!hasPermission('upload_image')) {
      setError('Your account does not currently have the "Upload Images" permission.');
      return;
    }

    setError(null);
    setUploading(true);
    try {
      const uploaded = await imagesApi.upload(file, folder, token);
      onChange(uploaded.url, uploaded.fileId);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {safePreview && (
          <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-stone-300 dark:border-zinc-700 bg-stone-100 dark:bg-zinc-900 shrink-0">
            <img
              src={safePreview}
              alt="Selected archival preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-60 cursor-pointer"
            >
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#6366F1]" />
              ) : (
                <ImagePlus className="w-4 h-4 text-[#6366F1]" />
              )}
              <span>{uploading ? 'Uploading to ImageKit...' : value ? 'Replace Image' : 'Upload via ImageKit'}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange('', '')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border border-red-200 dark:border-red-900/60 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>

          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value, '')}
            placeholder="Or paste HTTPS image URL (https://ik.imagekit.io/...)"
            className="w-full px-3 py-2 min-h-[44px] text-base sm:text-xs rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
          />
          <p className="text-[11px] text-stone-500 dark:text-stone-400">{helperText}</p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-2.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-xs text-red-800 dark:text-red-200"
        >
          {error}
        </div>
      )}
    </div>
  );
}
