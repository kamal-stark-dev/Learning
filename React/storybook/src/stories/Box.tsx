type BoxProps = {
  index: number;
};

function Box({ index }: BoxProps) {
  return (
    <div
      key={index}
      className="text-lg bg-gray-200 w-20 h-20 flex justify-center items-center rounded-md"
    >
      {index + 1}
    </div>
  );
}

export default Box;
