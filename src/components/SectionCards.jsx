import m1 from "../assets/Rectangle 20.svg";
import m2 from "../assets/Rectangle 21.svg";
import m3 from "../assets/Rectangle 22.svg";
import Cards from "./Cards";

export default function SectionCards() {
  return (
    <div className="mx-auto flex flex-col gap-2 max-w-[80%]">
      <h2 className="font-extrabold mb-8 text-[20px] ">NEW ARRIVALS</h2>
      <div className="py-4 flex flex-row gap-16">
        <Cards img={m1}>
          <h3 className="font-bold mt-4">Hoodies e Sweetshirt</h3>
          <p>Explore Now</p>
        </Cards>

        <Cards img={m2}>
          <h3 className="font-bold mt-4">Coats e Parkas</h3>
          <p>Explore Now</p>
        </Cards>

        <Cards img={m3}>
          <h3 className="font-bold mt-4">Tees e T-Shirt</h3>
          <p>Explore Now</p>
        </Cards>
      </div>
    </div>
  );
}
