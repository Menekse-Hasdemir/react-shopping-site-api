import Category from './Category.jsx';
export default function CategoryList({ categories }) {
  /* ADIM 2: categorileri prop olarak alabilirsin */
  return (
    <>
      {categories.map((item, index) => (
        <Category category={item} key={index} />
      ))}
    </>
  );
}
