export default function Cards({ children, img }) {
  return (
    <div className="max-w-[400px]">
      <img width={300} src={img}/>
      {children}
    </div>
  );
} 
