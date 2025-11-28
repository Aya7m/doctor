// import { createContext } from "react";

// export const AppContext = createContext();

// const AppContextProvider = (props) => {
//   // calcolate age
//   const calculateAge = (dob) => {
//     if (!dob) return "N/A";

//     const today = new Date();
//     const birthDay = new Date(dob);

//     let age = today.getFullYear() - birthDay.getFullYear();

//     const m = today.getMonth() - birthDay.getMonth();
//     if (m < 0 || (m === 0 && today.getDate() < birthDay.getDate())) {
//       age--;
//     }

//     return age;
//   };

//     const months = [
//     " ",
//     "January","February","March","April","May","June",
//     "July","August","September","October","November","December",
//   ];

//   const slotDateFormit = (slotDate) => {
//     const [day, month, year] = slotDate.split("_");
//     return `${day} ${months[Number(month)]} ${year}`;
//   };

//   const currence='EGP'

//   const value = { calculateAge,slotDateFormit ,currence};
//   return (
//     <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
//   );
// };

// export default AppContextProvider;

import { createContext, useMemo, useCallback } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  // months ثابتة → نستخدم useMemo
  const months = useMemo(
    () => [
      " ",
      "January","February","March","April","May","June",
      "July","August","September","October","November","December",
    ],
    []
  );

  // calculateAge → نستخدم useCallback عشان الفانكشن ما تتعملش كل render
  const calculateAge = useCallback((dob) => {
    if (!dob) return "N/A";

    const today = new Date();
    const birthDay = new Date(dob);

    let age = today.getFullYear() - birthDay.getFullYear();
    const m = today.getMonth() - birthDay.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDay.getDate())) {
      age--;
    }

    return age;
  }, []);

  // slotDateFormit → نستخدم useCallback، dependency على months
  const slotDateFormit = useCallback((slotDate) => {
    const [day, month, year] = slotDate.split("_");
    return `${day} ${months[Number(month)]} ${year}`;
  }, [months]);

  const currence = "EGP";
  const backendUrl = import.meta.env.VITE_BACKEND;

  // value → نستخدم useMemo عشان object ثابت ومش يتغير إلا لما الدوال تتغير
  const value = useMemo(
    () => ({ calculateAge, slotDateFormit, currence,backendUrl }),
    [calculateAge, slotDateFormit,backendUrl]
  );

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
