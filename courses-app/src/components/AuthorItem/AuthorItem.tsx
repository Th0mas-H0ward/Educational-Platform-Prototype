type AuthorItemProps = {
  containerClass?: string,
  paragraphClass?: string,
  buttonClass?: string,
  authorId: string,
  authorName: string,
  onDelete: (id: string) => void,
  onAdd: (id: string) => void,
  isAdded: boolean
}

export default function AuthorItem({ containerClass, paragraphClass, buttonClass, authorId, authorName, onDelete, onAdd, isAdded }: AuthorItemProps) {
  const contClass = containerClass || '';
  const parClass = paragraphClass || '';
  const btnClass = buttonClass || '';

  return (
    <div className={contClass}>
      <p className={parClass}>{authorName}</p>
      {!isAdded && (<button className={btnClass} type="button" onClick={() => onAdd(authorId)} aria-label="Add author"><img src="/src/assets/plus-icon.png" alt="Add author" /></button>)}
      <button className={btnClass} type="button" onClick={() => onDelete(authorId)}><img src="/src/assets/delete-icon-small.png" alt="Delete author" /></button>
    </div>
  );
}