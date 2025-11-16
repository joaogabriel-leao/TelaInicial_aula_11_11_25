import imgLetsExplore from "../assets/LetsExplore.svg";
import Button from "./Button";
import ImagemIlustrativa from "./ImagemIlustrativa";

export default function ConteudoBodyInicial() {
  return (
    <div className="flex flex-row bg-[#F4F6F5] mx-auto  max-w-[85%] rounded-[25px] my-12">
      <div className="flex flex-col  gap-4 justify-center mx-16 ">
        <img width={200} src={imgLetsExplore} alt="letsExplore" />
        <p className="font-regular ">Live for Influential and Innovative fashion!</p>
        <Button padding="py-[12px] px-[16px]" fontSize="text-[10px] font-bold">
          SHOP NOW
        </Button>
      </div>
      <div className="mx-auto">
        <ImagemIlustrativa />
      </div>
    </div>
  );
}
