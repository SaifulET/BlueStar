import layer1 from "../assets/Layer_1 (1).png";

const AfterHero = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-[141px]  lg:px-[144px] pb-[120px] w-[1220px] m-auto">
      
      {/* Logo */}
      <div className="">
        <img
          src={layer1}
          alt="BlueStar Logo"
         width={400}height={84}
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-start gap-6 w-[563px] h-[264px] text-black">
  <h2 className="text-2xl lg:text-3xl font-semibold leading-snug">
    BlueStar Building Timeless Spaces, Creating Lasting Value
  </h2>
  <p className="text-base lg:text-lg leading-relaxed">
    For more than 30 years, BlueStar has sought to create only the highest
    quality estates in residential and commercial real estate development
    and provides plots and custom functional spaces for clients while
    continuously and noticeably increasing market value for years to come.
  </p>
</div>


    </div>
  );
};

export default AfterHero;
