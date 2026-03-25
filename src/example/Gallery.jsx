import React, { useState } from 'react';

const Gallery = () => {

  const images = [
    "https://via.placeholder.com/300",
    "https://picsum.photos/300",
    "https://placeimg.com/300/300/any",
    "https://source.unsplash.com/random/300x300",
    "https://dummyimage.com/300",
    "https://loremflickr.com/300/300",
    "https://loremflickr.com/320/240",
    "https://www.fillmurray.com/300/300",
    "https://www.placecage.com/300/300",
    "https://www.stevensegallery.com/300/300"
  ];

  const [index, setIndex] = useState(0);
  const handleIncrease = () =>{
    index === images.length -1 ?
    setIndex(0):
      setIndex(index +1);
  }
  const handleDecrease = () =>{
    index === 0?
    setIndex(images.length - 1):
      setIndex(index -1);
  }

  const handlePrev = ()=> {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () =>{
    setIndex((prev) =>(prev === images.length -1 ? 0: prev + 1));
  };

  return (
    <div>
      <h2>갤러리</h2>
      <div>
        <button onClick={handleDecrease}>이전</button>
        <img src={images[index]} alt="" />
        <button onClick={handleIncrease}>다음</button>
      </div>
    </div>
  );
};

export default Gallery;