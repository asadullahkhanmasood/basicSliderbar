import React, { useState } from "react";
import "./body.css";
function Main() {
  let [check, setCheck] = useState(false);

  const handleEvent = () => {
    setCheck(!check);
  };

  console.log(check);

  return (
    <>
      <section className="bg-amber-200 flex h-200 relative">
        <div
          className={`side_bar h-full border flex flex-col justify-between w-60 absolute bg-red-400 ${
            check ? "boxshow" : "notshow"
          }`}
        >
          <div className="closing_btn border items-center flex justify-center absolute left-90 ">
            <button onClick={handleEvent}>k</button>
          </div>
          <div className="each_item items-center border h-full flex justify-center">
            <a href="">HOME</a>
          </div>
          <div className="each_item items-center border h-full flex justify-center">
            <a href="">ABOUT US</a>
          </div>
          <div className="each_item items-center border h-full flex justify-center">
            <a href="">CONTACT US</a>
          </div>

          <div className="each_item items-center border h-full flex justify-center">
            <a href="">SERVICE</a>
          </div>
          <div className="each_item items-center border h-full flex justify-center">
            <a href="">LEARN MORE</a>
          </div>
        </div>

        <div className="remaining_body bg-amber-700">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est sunt
            laborum dignissimos accusantium facere placeat voluptatem ipsa
            eligendi excepturi inventore qui incidunt ratione totam officiis,
            architecto maxime eveniet, doloremque obcaecati?
          </p>
        </div>
      </section>
    </>
  );
}

export default Main;
