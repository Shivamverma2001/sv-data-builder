import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  className?: string;
  readOnly?: boolean;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ 
  value, 
  onChange,
  className = "h-[320px]", // default height
  readOnly = false
}) => {
  const modules = {
    toolbar: readOnly ? false : [
      ['bold', 'italic', 'underline'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['clean']
    ],
  };

  const formats = [
    'bold', 'italic', 'underline',
    'color', 'background',
    'align', 'size',
  ];

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      modules={modules}
      formats={formats}
      className={className}
      readOnly={readOnly}
    />
  );
};

export default RichTextEditor; 