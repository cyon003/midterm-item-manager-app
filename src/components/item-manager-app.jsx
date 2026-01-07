// import "./item-manager-app.css"

// import { useState, useRef } from "react";

// import deleteLogo from '../assets/delete.svg';
// import stationaryLogo from '../assets/ink_pen.svg';
// import kitchenwareLogo from "../assets/flatware.svg";
// import applianceLogo from "../assets/electrical_services.svg";

// function ItemManager () {

//   /*
//    * !!! IMPORTANT !!!
//    * - You MUST use the given states and refs in your code.
//    * - You MAY add additional state, refs, and variables if needed.
//    */

//   const [items, setItems] = useState([]);
//   const [errorMsg, setErrorMsg] = useState("");

//   // You must use this ref for the item name input
//   const itemName = useRef(null);

//   //TODO: Your code goes here

//   /*
//    * !!! IMPORTANT !!!
//    * - Implement your output based on the given sample layout.
//    * - The id and className attributes below MUST be preserved.
//    * - Your CSS MUST use the existing id and className selectors.
//    */
//   return (
//     <>
//       <div id="h1">
//         Item Management
//       </div>
//       <div id="data-area">
//         <table id="item-table" className="item-table">
//           <thead>
//             <tr>
//               <th id="col-item-id">ID</th>
//               <th id="col-item-name">Name</th>
//               <th id="col-item-category">Category</th>
//               <th id="col-item-price">Price</th>
//               <th id="col-item-action">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/*
//               * TODO: Your code goes here
//               * !!! IMPORTANT !!!
//               * - All items must be listed here (above the form row).
//               * - Your input form must be implemented as the LAST row in this table.
//               */}
//           </tbody>
//         </table>
//       </div>
//       <div id="error-message">
//          {/* You MUST display the errorMsg state here. */}
//       </div>
//     </>
//   );
// }

// export default ItemManager

import "./item-manager-app.css";

import { useState, useRef } from "react";

import deleteLogo from "../assets/delete.svg";
import stationaryLogo from "../assets/ink_pen.svg";
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  // Seed data so it looks like the sample immediately
  const [items, setItems] = useState([
    { id: 1, name: "Color Pencil set 32", category: "Stationary", price: 11.99 },
    { id: 2, name: "Small Kitty Lamp", category: "Appliance", price: 44.88 },
    { id: 3, name: "Knife Set 4pcs", category: "Kitchenware", price: 23.11 },
  ]);

  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // Additional refs for other fields (allowed)
  const itemCategory = useRef(null);
  const itemPrice = useRef(null);

  // Keep next id auto-increment (based on seeded data)
  const nextIdRef = useRef(4);

  const categoryToIcon = (cat) => {
    if (cat === "Stationary") return stationaryLogo;
    if (cat === "Kitchenware") return kitchenwareLogo;
    if (cat === "Appliance") return applianceLogo;
    return null;
  };

  const validate = (name, category, priceNum) => {
    if (!name) return "Item name must not be empty";

    const duplicated = items.some(
      (it) => it.name.trim().toLowerCase() === name.toLowerCase()
    );
    if (duplicated) return "Item must not be duplicated";

    if (!category) return "Please select a category";

    if (Number.isNaN(priceNum) || priceNum < 0)
      return "Price must not be less than 0";

    return "";
  };

  const clearForm = () => {
    if (itemName.current) itemName.current.value = "";
    if (itemCategory.current) itemCategory.current.value = "";
    if (itemPrice.current) itemPrice.current.value = "";
  };

  const onAddItem = () => {
    const name = (itemName.current?.value || "").trim();
    const category = itemCategory.current?.value || "";
    const priceNum = Number(itemPrice.current?.value);

    const msg = validate(name, category, priceNum);
    if (msg) {
      setErrorMsg(msg);
      return;
    }

    const newItem = {
      id: nextIdRef.current,
      name,
      category,
      price: priceNum,
    };

    setItems((prev) => [...prev, newItem]);
    nextIdRef.current += 1;
    setErrorMsg("");
    clearForm();
  };

  const onDelete = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setErrorMsg("");
  };

  return (
    <>
      <div id="h1">Item Management</div>

      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {/* All items ABOVE the form row */}
            {items.map((it) => (
              <tr key={it.id}>
                <td>{it.id}</td>
                <td>{it.name}</td>
                <td className="iconCell">
                  <img src={categoryToIcon(it.category)} alt={it.category} />
                </td>
                <td>{Number(it.price).toFixed(2)}</td>
                <td className="iconCell">
                  <img
                    src={deleteLogo}
                    alt="delete"
                    className="deleteIcon"
                    onClick={() => onDelete(it.id)}
                  />
                </td>
              </tr>
            ))}

            {/* Form MUST be the LAST row */}
            <tr>
              <td></td>
              <td>
                <input ref={itemName} type="text" />
              </td>
              <td>
                <select ref={itemCategory} defaultValue="">
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input ref={itemPrice} type="number" defaultValue="0" />
              </td>
              <td class="add-item-button">
                <button onClick={onAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div id="error-message">
        {/* You MUST display the errorMsg state here. */}
        {errorMsg && <div className="error">{errorMsg}</div>}
      </div>
    </>
  );
}

export default ItemManager;
