export function getBooks() {
  const books = localStorage.getItem("user");
  if (books) return JSON.parse(books);
  return [];
}

export const addBook = (book) => {
  const books = getBooks();
  const isExist = books.find(
    (p) => p.id === book.id
  );
  if (isExist) {
    return console.log("already exist");
  }
  books.push(book);
  localStorage.setItem("user", JSON.stringify(books));
};
