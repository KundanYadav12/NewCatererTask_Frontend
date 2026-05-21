import { useEffect, useState } from "react";
import { Search, IndianRupee } from "lucide-react";
import api from "../api/axios";
import CatererCard from "../components/CatererCard";
import "../App.css";

export default function Caterers() {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [priceFilter, setPriceFilter] = useState(1500);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await api.get("/caterers");
            setData(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredData = data.filter((item) => {
        return (
            item.name.toLowerCase().includes(search.toLowerCase()) &&
            item.pricePerPlate <= priceFilter
        );
    });

    return (
        <div className="container">
            <h1>Caterers</h1>

            <div className="filters-wrapper">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search caterer..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="price-filter">
                    <div className="price-top">
                        <div className="price-label">
                            <IndianRupee size={16} />
                            <span>Max Price Per Plate</span>
                        </div>

                        <span className="price-value">
                            ₹ {priceFilter}
                        </span>
                    </div>

                    <input
                        type="range"
                        min="100"
                        max="1500"
                        step="50"
                        value={priceFilter}
                        onChange={(e) => setPriceFilter(e.target.value)}
                        className="range-slider"
                    />
                </div>
            </div>
         

            <div className="grid">
                {loading ? (
                    <>
                        <div className="loader-card"></div>
                        <div className="loader-card"></div>
                        <div className="loader-card"></div>
                    </>
                ) : filteredData.length > 0 ? (
                    filteredData.map((item) => (
                        <CatererCard key={item.id} data={item} />
                    ))
                ) : (
                    <div className="empty-state">
                        No caterers found matching your filters.
                    </div>
                )}
            </div>
        </div>
    );
}