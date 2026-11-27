import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, Video, Check, Info, FolderOpen } from 'lucide-react';
import { saveMediaItem, fileToDataUrl } from '../../utils/mediaStorage';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetKey: string;
  targetTitle: string;
  isVideo?: boolean;
  onSuccess: (newUrl: string) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  targetKey,
  targetTitle,
  isVideo = false,
  onSuccess,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'guide'>('upload');

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = await fileToDataUrl(file);
      setPreviewUrl(url);
    }
  };

  const handleSave = async () => {
    if (!previewUrl) return;
    setIsSaving(true);
    try {
      await saveMediaItem(targetKey, previewUrl);
      onSuccess(previewUrl);
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn text-white">
      <div className="relative w-full max-w-lg rounded-3xl glass-card bg-[#0B1528] p-6 md:p-8 shadow-2xl border border-pastel-gold/40">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-slate-800 text-pastel-gold border border-pastel-gold/30 mb-3">
            {isVideo ? <Video className="w-6 h-6" /> : <ImageIcon className="w-6 h-6" />}
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            {isVideo ? 'Upload Video for Hasni' : 'Upload Photo of Hasni'}
          </h3>
          <p className="text-sm text-slate-300 mt-1 font-medium">
            For: <span className="text-pastel-gold font-semibold">{targetTitle}</span>
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 mb-6">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 pb-3 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === 'upload'
                ? 'border-pastel-gold text-pastel-gold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Instant Browser Upload
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 pb-3 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === 'guide'
                ? 'border-pastel-gold text-pastel-gold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Static Files Guide
          </button>
        </div>

        {activeTab === 'upload' ? (
          <div>
            {/* Upload Box */}
            <label className="flex flex-col items-center justify-center w-full h-52 border-2 border-dashed border-pastel-gold/40 rounded-2xl cursor-pointer bg-slate-900/80 hover:bg-slate-800/80 transition-all p-4 text-center overflow-hidden group">
              {previewUrl ? (
                isVideo ? (
                  <video src={previewUrl} controls className="max-h-full rounded-xl object-contain" />
                ) : (
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-h-full object-contain rounded-xl shadow-sm"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-slate-800 shadow-md flex items-center justify-center text-pastel-gold group-hover:scale-110 transition-transform mb-3 border border-pastel-gold/30">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Click to browse or drag & drop file
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {isVideo ? 'MP4, WebM or MOV' : 'JPG, PNG, HEIC or WebP'} (any size)
                  </p>
                </div>
              )}
              <input
                type="file"
                accept={isVideo ? 'video/*' : 'image/*'}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {previewUrl && (
              <p className="text-xs text-green-400 bg-green-950/60 rounded-xl p-2.5 mt-3 flex items-center gap-2 border border-green-700/50">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>File loaded! Click "Save to Memories" below to apply it.</span>
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-700 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!previewUrl || isSaving}
                onClick={handleSave}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-pastel-gold to-amber-600 hover:from-amber-500 hover:to-pastel-gold text-slate-950 font-bold text-sm shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSaving ? 'Saving...' : 'Save to Memories'}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-left space-y-4 text-xs md:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-slate-900 border border-pastel-gold/30">
              <div className="flex items-center gap-2 text-pastel-gold font-semibold mb-1">
                <FolderOpen className="w-4 h-4" />
                <span>Permanent Static File Method</span>
              </div>
              <p className="leading-relaxed">
                If you prefer keeping permanent media in the project directory:
              </p>
              <ol className="list-decimal list-inside space-y-1.5 mt-2 text-xs">
                <li>
                  Place your photos inside: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold">public/assets/photos/</code>
                </li>
                <li>
                  Place your videos inside: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold">public/assets/videos/</code>
                </li>
                <li>
                  Open <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold">src/data/memories.ts</code> and update the <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold">image</code> or <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold">videoSrc</code> path.
                </li>
              </ol>
            </div>
            <p className="text-xs text-slate-400 italic">
              💡 Tip: Browser upload is stored safely in your browser's local database so you see changes instantly without rebuilding!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
