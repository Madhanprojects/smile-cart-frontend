import { useState, useEffect, useRef } from "react";

import { Left, Right } from "neetoicons";
import { Button } from "neetoui";

const Carousel = ({ imageUrls, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerId = useRef(null);

  useEffect(() => {
    timerId.current = setInterval(handleNext, 3000);

    return () => clearInterval(timerId.current);
  }, []);

  const resetTimer = () => {
    clearInterval(timerId.current);
    timerId.current = setInterval(handleNext, 3000);
  };

  const handleNext = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % imageUrls.length);
  };

  const handlePrevious = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1) % imageUrls.length);
  };

  return (
    <>
      <div className="flex items-center">
        <Button
          className="shrink-0 focus-within:ring-0 hover:bg-transparent"
          icon={Left}
          style="text"
          onClick={() => {
            handlePrevious();
            resetTimer();
          }}
        />
        <img
          alt={title}
          className="max-w-56 h-56 max-h-56 w-56"
          src={imageUrls[currentIndex]}
        />
        <Button
          className="shrink-0 focus-within:ring-0 hover:bg-transparent"
          icon={Right}
          style="text"
          onClick={() => {
            handleNext();
            resetTimer();
          }}
        />
      </div>
      <div className="flex space-x-1">
        {imageUrls.map((_, index) => {
          const defaultClasses =
            "h-3 w-3 rounded-full cursor-pointer border border-black";

          const dotClassNames =
            index === currentIndex
              ? `${defaultClasses} bg-black`
              : `${defaultClasses} bg-white`;

          return (
            <span
              className={dotClassNames}
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                resetTimer();
              }}
            />
          );
        })}
      </div>
    </>
  );
};

export default Carousel;
