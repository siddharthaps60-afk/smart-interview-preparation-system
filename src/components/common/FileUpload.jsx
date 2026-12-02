import { useRef, useState } from 'react'
import { UploadCloud, FileText, X, CheckCircle } from 'lucide-react'

export default function FileUpload({ onFileSelect, accept = '.pdf,.doc,.docx', label = 'Drag & drop your file here', sublabel = 'or click to browse' }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
      onFileSelect && onFileSelect(droppedFile)
    }
  }

  const handleChange = (e) => {
    const selected = e.target.files[0]
    if (selected) {
      setFile(selected)
      onFileSelect && onFileSelect(selected)
    }
  }

  const removeFile = (e) => {
    e.stopPropagation()
    setFile(null)
    if (inputRef.current) inputRef.current.value = ''
    onFileSelect && onFileSelect(null)
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
        dragging
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 scale-[1.02]'
          : file
          ? 'border-accent-500 bg-accent-50 dark:bg-accent-950/20'
          : 'border-slate-300 dark:border-slate-600 hover:border-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      {!file ? (
        <div className="flex flex-col items-center gap-3">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${dragging ? 'bg-primary-500' : 'bg-slate-100 dark:bg-slate-700'}`}>
            <UploadCloud className={`w-7 h-7 ${dragging ? 'text-white' : 'text-slate-400'}`} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{sublabel}</p>
          </div>
          <p className="text-xs text-slate-400">Supported: {accept.split(',').join(', ')}</p>
        </div>
      ) : (
        <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-100 dark:bg-accent-900/40 flex items-center justify-center">
              <FileText className="w-5 h-5 text-accent-600 dark:text-accent-400" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{file.name}</p>
              <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-accent-500" />
            <button onClick={removeFile} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
