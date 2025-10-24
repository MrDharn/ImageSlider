import React, { useEffect, useState } from "react";
import '../css/ImageSlider.css'
import { FcPrevious, FcNext } from "react-icons/fc";
const ImageSlider = () => {
  const [images, setImages] = useState([]);
  const [imageCounter, setImageCounter] = useState(0);
  const [errMsg, setErrMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const URL = "https://picsum.photos/v2/list?page=1&limit=15";

  async function fetchImage(url) {
    try {
      setLoading(true);
      const response = await fetch(url);
      const data = await response.json();

      if (data) {
        setImages(data);
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      setErrMsg(e.message);
    }
  }

  useEffect(() => {
    if (URL !== "") fetchImage(URL);
  }, [URL]);

  if (loading) {
    return <div className="loading">Loading Please wait!!</div>;
  }

  if (errMsg !== null) {
    return <div className="err">Data could not be fetched!!!! {errMsg}</div>;
  }
//   console.log(images);

  const handleNext = ()=> {
    if(imageCounter === (images.length - 1)){
        setImageCounter(0)
    } else setImageCounter(imageCounter + 1)
  }

  const handlePrev = ()=>{
    if(imageCounter <= 0){
        setImageCounter(images.length - 1);
    }

    else setImageCounter(imageCounter - 1);

  }
// console.log(imageCounter)
  return (
    <div className="container">
        <div>

            <FcPrevious className="arrow arrow-left" onClick={handlePrev} />

            {images.map((eachImage, index) => {
                // console.log(eachImage.id, imageCounter, index)
                return (
                    <img src={eachImage.download_url} alt={eachImage.download_url} key={eachImage.id} className={imageCounter === index ? 'visible':'hidden'}/>
                );
            })}
            <FcNext className="arrow arrow-right" onClick={handleNext} />
        </div>
        <span>
            {
                images.map((_, index) => {
                    return <button className="indicator-btn" key={index}></button>
                })
            }
        </span>
    </div>
  );
};
export default ImageSlider;
