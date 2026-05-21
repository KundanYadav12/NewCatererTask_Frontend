import { MapPin, Star } from "lucide-react";

export default function CatererCard({ data }) {
  return (
    <div className="card">
      <h3>{data.name}</h3>
      <p className="location">
        <MapPin size={14} />
        {data.location}
      </p>
      <p>₹ {data.pricePerPlate} / plate</p>
      <p>{data.cuisines.join(", ")}</p>

      <div className="rating">
        <Star size={15} fill="#E8871E" strokeWidth={1.8} />
        <span>{data.rating}</span>
      </div>
    </div>
  );
}