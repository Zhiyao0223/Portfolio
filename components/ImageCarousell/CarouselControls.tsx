type CarouselControlsProps = {
  canScrollPrev: boolean;
  canScrollNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

const CarouselControls = ({
  canScrollPrev,
  canScrollNext,
  onPrev,
  onNext,
}: CarouselControlsProps) => {
  return (
    <div className="flex justify-end gap-2">
      <button
        onClick={() => {
          if (canScrollPrev) {
            onPrev();
          }
        }}
        disabled={!canScrollPrev}
        className={`px-4 py-2 text-white rounded-md ${
          canScrollPrev ? "bg-indigo-400" : "bg-indigo-200"
        }`}
      >
        Prev
      </button>
      <button
        onClick={() => {
          if (canScrollNext) {
            onNext();
          }
        }}
        disabled={!canScrollNext}
        className={`px-4 py-2 text-white rounded-md ${
          canScrollNext ? "bg-indigo-400" : "bg-indigo-200"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default CarouselControls;
