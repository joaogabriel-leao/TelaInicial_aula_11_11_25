export default function Button({children ,  padding, fontSize }) {
  return (
    <div>
      <button
        className={`bg-black text-white ${padding} ${fontSize} rounded-[5px] cursor-pointer `}
      >
        {children}
      </button>
    </div>
  );
}
