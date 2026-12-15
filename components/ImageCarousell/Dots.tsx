type DotsProps = {
  itemsLength: number;
  selectedIndex: number;
};

const Dots = ({ itemsLength, selectedIndex }: DotsProps) => {
  const arr = Array.from({ length: itemsLength });
  return (
    <div className="flex gap-1 my-2 justify-center -translate-y-5">
      {arr.map((_, index) => {
        const selected = index === selectedIndex;
        return (
          <div
            className={`h-2 w-2 rounded-full transition-all duration-300 bg-indigo-400 ${
              selected ? "" : "opacity-50"
            }`}
            key={index}
          ></div>
        );
      })}
    </div>
  );
};

export default Dots;
