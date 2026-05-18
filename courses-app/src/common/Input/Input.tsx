type InputProps = {
  id: string,
  name: string;
  labelText: string,
  placeholderText: string,
  value: string,
  error: string,
  className?: string,
  isRequired?: boolean,
  isTextArea?: boolean,
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};

export default function Input({ id, name, labelText, placeholderText, value, error, className, isRequired, isTextArea, onChange }: InputProps) {
  
  const inputClass = className || '';
  const InputComponent = isTextArea ? 'textarea' : 'input';
  
  return (
    <label htmlFor={id} >
      <b style={{display:'block'}}>{labelText}</b>
      <InputComponent id={id} name={name} className={inputClass} placeholder={placeholderText} required={isRequired} value={value} onChange={onChange as any} style={ error ? { outline: '1px solid red'} : {}}/>
      <p style={{position: 'absolute', color: 'red'}}>{error}</p>
    </label>
  );
}