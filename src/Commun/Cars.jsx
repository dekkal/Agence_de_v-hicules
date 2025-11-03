import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import image1 from "./../assets/cover.jpg";
import image2 from "./../assets/Copie (2) de imagesbbb.jpg";
import image3 from "./../assets/image3.jpg";
import image4 from "./../assets/image4.jpeg";
import image5 from "./../assets/image5.gif";
import image6 from "./../assets/image6.jpeg";
import "./../assets/style.scss"


const data=[
  {
    image:image1,
  },
  {
    image:image2,
  },
  {
    image:image3,

  },
  {
    image:image4,
  },

  {
    image:image5,
  },
  {
    image:image6,
  },
  {
    image:image1,
  }

  
]

function  SlideCard() {
  
    let settings = {
        dots: false,
         arrows: true, 
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
            },
          },
          {
            breakpoint: 640,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      };

  return (
   
    <div className='h-screen bg-slate-600 pt-10'>

      <div className='w-3/4 m-auto '>
      <Slider {...settings}>
  {
    data.map((item, index) => (
      <div key={index} className="px-5"> {/* padding horizontal entre les slides */}
        <div className="bg-white rounded-xl overflow-hidden shadow-md">
          <img
            src={item.image}
            className="w-full h-40 object-contain rounded-md mb-4"
          />
      
        </div>
      </div>
    ))
  }
</Slider>
      </div>
    </div>
  
  );
}


export default SlideCard;