import React from "react";
import { Upload, X, FileText } from "lucide-react";

interface BlankSlideProps {
  text: string;
  setText: (t: string) => void;
  title: string;
  setTitle: (t: string) => void;
  uploadedFile: File | { name: string; size: number; type: string } | null;
  setUploadedFile: (f: File | { name: string; size: number; type: string } | null) => void;
  previewUrl: string | null;
  setPreviewUrl: (u: string | null) => void;
  isEditingTitle: boolean;
  setIsEditingTitle: (b: boolean) => void;
  isDragOver: boolean;
  setIsDragOver: (b: boolean) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  readOnly: boolean;
  backgroundImage?: string;
  backgroundColor?: string;
}

const BlankSlide: React.FC<BlankSlideProps> = ({
  text, setText,
  title, setTitle,
  uploadedFile, setUploadedFile,
  previewUrl, setPreviewUrl,
  isEditingTitle, setIsEditingTitle,
  isDragOver, setIsDragOver,
  fileInputRef,
  readOnly,
  backgroundImage,
  backgroundColor
}) => {
  // Helper to check if uploadedFile is a real File object
  const isRealFile = uploadedFile instanceof File;
  // Helper to get file metadata (from File or from metadata object)
  const fileMeta = uploadedFile && typeof uploadedFile === 'object' && !isRealFile
    ? uploadedFile // metadata object
    : isRealFile
      ? { name: uploadedFile.name, size: uploadedFile.size, type: uploadedFile.type }
      : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      // Store only metadata in blankSlideData/localStorage
      setUploadedFile(file);
      setPreviewUrl(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
      // Also store metadata for persistence
      setTimeout(() => {
        setUploadedFile({ name: file.name, size: file.size, type: file.type });
        setPreviewUrl(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
      }, 0);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file);
      setPreviewUrl(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
      setTimeout(() => {
        setUploadedFile({ name: file.name, size: file.size, type: file.type });
        setPreviewUrl(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
      }, 0);
      e.dataTransfer.clearData();
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Add this style object
  const backgroundStyle = React.useMemo(() => {
    if (backgroundColor) {
      return {
        backgroundColor,
        backgroundImage: 'none',
      };
    }
    if (backgroundImage) {
      return {
        backgroundImage: `url(${backgroundImage})`,
        backgroundColor: 'transparent',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundBlendMode: 'overlay',
      };
    }
    return {
      backgroundColor: 'white',
      backgroundImage: 'none',
    };
  }, [backgroundColor, backgroundImage]);

  return (
    <div className="overflow-hidden w-[100%] h-[100%] p-4" style={backgroundStyle}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
          {isEditingTitle ? (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setIsEditingTitle(false);
                }
              }}
              className="text-xl font-semibold bg-transparent border-b border-white focus:outline-none focus:border-white/80 w-full"
              autoFocus
              readOnly={readOnly}
            />
          ) : (
            <h2 
              className="text-xl font-semibold cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setIsEditingTitle(true)}
            >
              {title}
            </h2>
          )}
        </div>

        <div className="p-6 space-y-6">
          {/* Textarea Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Content & Notes
            </label>
            <textarea
              className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200 bg-gray-50 focus:bg-white"
              placeholder="Type your slide content, notes, or any text here..."
              value={text}
              onChange={e => setText(e.target.value)}
              readOnly={readOnly}
            />
            <div className="text-right text-xs text-gray-400">
              {text.length} characters
            </div>
          </div>

          {/* File Upload Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Supporting Files
            </label>
            
            {!uploadedFile ? (
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
                  isDragOver 
                    ? 'border-blue-400 bg-blue-50 scale-105' 
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
                onClick={handleUploadClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <div className="space-y-3">
                  <div className={`inline-flex p-3 rounded-full ${isDragOver ? 'bg-blue-100' : 'bg-gray-100'}`}>
                    <Upload className={`h-6 w-6 ${isDragOver ? 'text-blue-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-700">
                      {isDragOver ? 'Drop your file here' : 'Upload a file'}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Drag & drop or click to browse
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Supports: Images, PDFs, Documents, Spreadsheets, and more
                    </p>
                  </div>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.csv,.json,.xml,.md,.rtf,.odt,.ods,.odp"
                />
              </div>
            ) : (
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <div className="flex items-start space-x-4">
                  {previewUrl ? (
                    <div className="flex-shrink-0">
                      <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="w-20 h-20 object-cover rounded-lg shadow-sm"
                      />
                    </div>
                  ) : (
                    <div className="flex-shrink-0 w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-8 w-8 text-blue-600" />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {fileMeta?.name || 'File'}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {fileMeta ? formatFileSize(fileMeta.size) : ''}
                    </p>
                    <div className="mt-2 flex space-x-2">
                      {isRealFile ? (
                        <a
                          href={URL.createObjectURL(uploadedFile)}
                          download={fileMeta?.name}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                        >
                          View/Download
                        </a>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-400 rounded">
                          File not available
                        </span>
                      )}
                      <button
                        onClick={handleUploadClick}
                        className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                      >
                        Replace
                      </button>
                    </div>
                  </div>
                  
                  {readOnly ? null : <button
                    onClick={handleRemoveFile}
                    className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>}
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default BlankSlide;