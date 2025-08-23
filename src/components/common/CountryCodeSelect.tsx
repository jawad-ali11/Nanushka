import React, { forwardRef } from "react";
import rightArrow from "../../assets/rightArrow.svg";
import CountryList from "country-list-with-dial-code-and-flag";
import Image from "next/image";
type Props = {
  style?: string;
  isCountryName?: boolean;
};
const CountryCodeSelect = forwardRef<HTMLSelectElement, Props>(
  ({ style, isCountryName, ...rest }: Props, ref) => {

  const data = CountryList.getAll();
  return (
    <div tabIndex={0} className={` ${style || "border-b pt-8 pb-2"}   flex  `}>
      <select
        ref={ref}
        {...rest}
        className="appearance-none outline-none text-xs w-full"
      >
        {data?.map((country, ind) => (
          <option key={ind} value={country.dialCode}>
            {isCountryName ? (
              country.name
            ) : (
              <>
                {country.flag} &nbsp; {country.name} ({country.dialCode})
              </>
            )}
          </option>
        ))}
      </select>
      <Image
        src={rightArrow}
        alt="right arrow"
        width={5}
        height={10}
        className="rotate-90 mr-1 "
      />
    </div>
  );
}
)
CountryCodeSelect.displayName = "CountryCodeSelect";

export default CountryCodeSelect;
