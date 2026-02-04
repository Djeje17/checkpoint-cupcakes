import { useEffect, useState } from "react";
import Cupcake from "../components/Cupcake";

/* ************************************************************************* */
type CupcakeType = {
  id: number;
  accessory_id: string;
  accessory: string;
  color1: string;
  color2: string;
  color3: string;
  name: string;
};

type AccessoryType = {
  id: string;
  name: string;
};

/* you can use sampleCupcakes if you're stucked on step 1 */
/* if you're fine with step 1, just ignore this ;) */
/* ************************************************************************* */

function CupcakeList() {
  // Step 1: get all cupcakes
  const [cupcakes, setCupcakes] = useState<CupcakeType[]>([]);
  const [accessories, setAccessories] = useState<AccessoryType[]>([]);
  const [selectedAccessory, setSelectedAccessory] = useState("");

  useEffect(() => {
    fetch("http://localhost:3310/api/cupcakes")
      .then((res) => res.json())
      .then((data) => {
        setCupcakes(data);
        console.info("Cupcakes chargés :", data);
      })
      .catch((err) => console.error("Erreur cupcakes:", err));

    // Step 3: get all accessories
    fetch("http://localhost:3310/api/accessories")
      .then((res) => res.json())
      .then((data) => {
        setAccessories(data);
        console.info("Accessoires chargés :", data);
      })
      .catch((err) => console.error("Erreur accessoires:", err));
  }, []);

  return (
    <>
      <h1>My cupcakes</h1>
      <form className="center">
        <label htmlFor="cupcake-select">
          Filter by{" "}
          {/* Étape 5 : On lie le select à l'état selectedAccessory */}
          <select
            id="cupcake-select"
            value={selectedAccessory}
            onChange={(e) => setSelectedAccessory(e.target.value)}
          >
            <option value="">--- All ---</option>
            {accessories.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.name}
              </option>
            ))}
          </select>
        </label>
      </form>

      <ul className="cupcake-list" id="cupcake-list">
        {cupcakes
          .filter(
            (cupcake) =>
              selectedAccessory === "" ||
              cupcake.accessory_id === selectedAccessory,
          )
          .map((cupcake) => (
            <li className="cupcake-item" key={cupcake.id}>
              {cupcake.name}
              <Cupcake data={cupcake} />
            </li>
          ))}
      </ul>
    </>
  );
}

export default CupcakeList;
