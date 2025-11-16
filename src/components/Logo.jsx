import img from "../assets/Vector.svg";

export default function Logo() {
  return (
    <div className="flex flex-row items-center gap-2 font-bold">
      <img src={img} alt="Logo" />
      <h1>FASHION</h1>
    </div>
  );
}
