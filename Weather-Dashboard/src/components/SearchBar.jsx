import React from "react";
import { useState } from "react";

function SearchBar(props) {
    const [city, setCity] = useState("");

    function handleSearch() {
        if(city.trim()===""){
            alert("City is empty");
            return;
        }
        props.onSearch(city.trim());
        setCity("");
    }
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Enter a city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    );
}

export default SearchBar;