import React, { useState } from "react";
import "../App.css";

/**
 * Fixed nested checkbox logic:
 * - "Select All" toggles everything
 * - Parent toggles all children
 * - Children update parent (checked / indeterminate / unchecked)
 */
const NestedCheckbox = () => {
  const [checked, setChecked] = useState({
    fruits: { apple: false, banana: false, orange: false },
    vegetables: { carrot: false, broccoli: false, potato: false },
  });

  const categoryKeys = Object.keys(checked);

  const isCategoryChecked = (cat) =>
    Object.values(checked[cat]).every(Boolean);

  const isCategoryIndeterminate = (cat) => {
    const vals = Object.values(checked[cat]);
    return vals.some(Boolean) && !vals.every(Boolean);
  };

  const isAllChecked = categoryKeys.every(isCategoryChecked);
  const isAnyChecked = categoryKeys.some((c) =>
    Object.values(checked[c]).some(Boolean)
  );

  const setCategory = (cat, value) => {
    setChecked((prev) => ({
      ...prev,
      [cat]: Object.fromEntries(Object.keys(prev[cat]).map((k) => [k, value])),
    }));
  };

  const setItem = (cat, item, value) => {
    setChecked((prev) => ({
      ...prev,
      [cat]: { ...prev[cat], [item]: value },
    }));
  };

  const setAll = (value) => {
    setChecked((prev) => {
      const next = { ...prev };
      categoryKeys.forEach((cat) => {
        next[cat] = Object.fromEntries(
          Object.keys(prev[cat]).map((k) => [k, value])
        );
      });
      return next;
    });
  };

  return (
    <div className="checkbox-group">
      {/* Select All */}
      <label>
        <input
          type="checkbox"
          checked={isAllChecked}
          ref={(el) => {
            if (el) el.indeterminate = !isAllChecked && isAnyChecked;
          }}
          onChange={(e) => setAll(e.target.checked)}
        />
        Select All
      </label>

      {/* Fruits */}
      <div className="card">
        <label>
          <input
            type="checkbox"
            checked={isCategoryChecked("fruits")}
            ref={(el) => {
              if (el) el.indeterminate = isCategoryIndeterminate("fruits");
            }}
            onChange={(e) => setCategory("fruits", e.target.checked)}
          />
          Fruits
        </label>
        <div className="checkbox-indent">
          {Object.entries(checked.fruits).map(([item, v]) => (
            <label key={item}>
              <input
                type="checkbox"
                checked={v}
                onChange={(e) => setItem("fruits", item, e.target.checked)}
              />
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </label>
          ))}
        </div>
      </div>

      {/* Vegetables */}
      <div className="card">
        <label>
          <input
            type="checkbox"
            checked={isCategoryChecked("vegetables")}
            ref={(el) => {
              if (el) el.indeterminate = isCategoryIndeterminate("vegetables");
            }}
            onChange={(e) => setCategory("vegetables", e.target.checked)}
          />
          Vegetables
        </label>
        <div className="checkbox-indent">
          {Object.entries(checked.vegetables).map(([item, v]) => (
            <label key={item}>
              <input
                type="checkbox"
                checked={v}
                onChange={(e) => setItem("vegetables", item, e.target.checked)}
              />
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NestedCheckbox;
