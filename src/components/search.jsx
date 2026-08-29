import { FiSearch } from "react-icons/fi";
import "../styles/Search.css";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { productActions } from "../store/reduxStore";

function Search() {

    const search = useRef();
    const dispatch = useDispatch();

    const handleSearch = () => {

        dispatch(
            productActions.setSearch(search.current.value)
        );

    };

    return (
        <div className="search-wrapper">

            <FiSearch className="search-icon" />

            <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                ref={search}
            />

            <button
                className="search-button"
                onClick={handleSearch}
            >
                Search
            </button>

        </div>
    );
}

export default Search;