import React from "react";
import rightArrow from "../../assets/rightArrow.svg";
import CountryList, { Country } from "country-list-with-dial-code-and-flag";
import Image from "next/image";

const CountryCodeSelect = () => {
  const data = CountryList.getAll();
  console.log(CountryList.findOneByDialCode('+92'));
  return (
    <div className="pt-8 border-b pb-2  flex ">
      <select
        name="countryCode"
        className="appearance-none outline-none text-xs w-full"
      >
        {data?.map((country, ind) => (
      
            <option key={ind} value={country.dialCode}>
              {country.flag} &nbsp; {country.name} ({country.dialCode})
            </option>
        
        ))}
      </select>
      <Image src={rightArrow} alt="right arrow" width={5} height={10} className="rotate-90 mr-1"/>
    </div>
  );
};

export default CountryCodeSelect;
