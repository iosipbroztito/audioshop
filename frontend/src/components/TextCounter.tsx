import { useState } from 'react';

interface TextCounterProps {
  defaultValue?: string;
}

export const TextCounter = ({ defaultValue = '' }: TextCounterProps) => {
  const [text, setText] = useState(defaultValue);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '400px' }}>
      <textarea
        value={text}
        onChange={handleChange}
        rows={4}
        placeholder="Введите текст..."
        style={{
          padding: '0.75rem',
          fontSize: '1rem',
          border: '1px solid #ccc',
          borderRadius: '2px',
          resize: 'vertical',
        }}
      />
      <div style={{ fontSize: '0.875rem', color: '#666', textAlign: 'right' }}>
        Символов: {text.length}
      </div>
    </div>
  );
};