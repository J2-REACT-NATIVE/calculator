import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  substract = "-",
  multiply = "x",
  divide = "/",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");
  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");
  const lastOperation = useRef<Operator | undefined>(Operator.add);

  // para limpiar la calculadora
  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = undefined;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }
    setNumber("-" + number);
  };

  const deleteLast = () => {
    let currentSign = "";
    let temporalNumber = number;
    if (number.includes("-")) {
      currentSign = "-";
      //extrae el texto desde el índice 1 hasta el final, removiendo temporalmente el signo.
      temporalNumber = number.substring(1);
    }
    if (temporalNumber.length > 1) {
        //Corta el texto desde el principio (0) hasta el penúltimo carácter (-1), eliminando eficazmente el último número de la derecha.
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }
    setNumber('0')
  };

//   const deleteLast = () => {
//   // Si solo queda un dígito (o un dígito con signo menos, ej: "5" o "-5")
//   if (number.length === 1 || (number.length === 2 && number.includes("-"))) {
//     return setNumber("0");
//   }
  
//   // En cualquier otro caso, simplemente remueve el último carácter
//   setNumber(number.slice(0, -1));
// };

  

  const buildNumber = (numberString: string) => {
    // Verificar si ya existe el punto decimal
    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      // si empieza la operacion con el punto decimal
      if (numberString === ".") {
        return setNumber(number + numberString);
      }

      // evualuar si viene otro 0 y no hay punti
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      //Evaluar si es diferente de cero, no hay punto y es el primer numero.
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      //Evitar el 0000000.00
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
    }
    setNumber(number + numberString);
  };

  useEffect(() => {
    //todo: calcular subResultado
    setFormula(number);
  }, [number]);

  return {
    formula,
    number,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
  };
};
