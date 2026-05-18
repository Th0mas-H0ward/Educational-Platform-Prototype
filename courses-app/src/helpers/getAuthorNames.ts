type Author = {
  id: string;
  name: string;
};

export default function getAuthorNames(authorIds: string[], authorsList?: Author[]): string {
  if (!authorsList || authorsList.length === 0) {
    return authorIds.join(', ');
  }
  
  return authorIds.map(id => {
    const author = authorsList.find(a => a.id === id);
    return author ? author.name : 'Unknown';
  }).join(', ');
}