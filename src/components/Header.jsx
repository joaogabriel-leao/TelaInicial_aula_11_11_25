import Logo from "./Logo";
import MenuNavegacao from "./MenuNavegacao";

export default function Header() {
    return (
      <div className=" my-4 mx-auto flex flex-row justify-between max-w-[90%]">
        <Logo />
        <MenuNavegacao />
      </div>
    );
}