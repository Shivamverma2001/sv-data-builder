import dynamic from 'next/dynamic';

const DynamicRichTextEditor = dynamic(() => import('./RichTextEditor'), {
  ssr: false,
  loading: () => <div style={{ height: '320px' }} />
});

export default DynamicRichTextEditor; 