import Button from "./Button";

export default function MenuNavegacao() {
  return (
    <div className="flex flex-row items-center gap-8 ">
      <ul className="flex flex-row gap-8">
        <li className="cursor-pointer"> CATALOGUE </li>
        <li className="cursor-pointer"> FASHION </li>
        <li className="cursor-pointer"> FAVOURITE </li>
        <li className="cursor-pointer"> LIFESTYLE </li>
      </ul>
      <Button padding="py-[5px] px-[12px]" fontSize="text-[12px]">
        SIGN UP
      </Button>
    </div>
  );
}
