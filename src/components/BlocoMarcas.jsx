import HM from "../assets/Rectangle 36.svg";
import shopify from "../assets/Rectangle 38.svg";
import levis from "../assets/Rectangle 43.svg";
import obey from "../assets/Rectangle 44.svg";
import lacoste from "../assets/Rectangle 45.svg";
import Amazon from "../assets/Rectangle 41.svg";
import ImgMarca from "./imgMarca";

export default function BlocoMarcas() {
  return (
    <div className="max-w-full my-12 bg-[#EBD96B]">
      <div className="ml-8  px-24 py-6 max-w-[85%] flex flex-row gap-28 ">
        <ImgMarca img={HM} />
        <ImgMarca img={shopify} />
        <ImgMarca img={levis} />
        <ImgMarca img={obey} />
        <ImgMarca img={lacoste} />
        <ImgMarca img={Amazon} />
      </div>
    </div>
  );
}
