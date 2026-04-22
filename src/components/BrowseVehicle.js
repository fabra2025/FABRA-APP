// src/components/BrowseVehicle.js
import React, { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSaved } from "../Context/SavedContext";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import "../App.css";

export default function BrowseVehicle({
  vehicles = [],
  savedVehicles = [],
  onSave = () => {},
  onUnsave = () => {},
  currentUser = null,
}) {
  const navigate = useNavigate();
  const { savedVehicles: globalSaved, addVehicle, removeVehicle } = useSaved();
  const [toast, setToast] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState({

    location: "",
    type: "",
    fuel: "",
    category: "",
    search: "",
    showSaved: false,
  });

  const topRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToast(null), 3000);
  };

  const locations = useMemo(
    () => [...new Set(vehicles.map((v) => v.location || "").filter(Boolean))],
    [vehicles]
  );
  const fuels = useMemo(
    () => [...new Set(vehicles.map((v) => v.fuel || "").filter(Boolean))],
    [vehicles]
  );
  const categories = useMemo(
    () => [...new Set(vehicles.map((v) => v.category || "").filter(Boolean))],
    [vehicles]
  );

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (filters.showSaved && !savedVehicles.some((s) => s.id === v.id)) return false;
      if (filters.location && v.location !== filters.location) return false;
      if (filters.type && v.type !== filters.type) return false;
      if (filters.fuel && v.fuel !== filters.fuel) return false;
      if (filters.category && v.category !== filters.category) return false;
      if (filters.search && !((v.name || v.title || v.model || "").toLowerCase().includes(filters.search.toLowerCase()))) return false;
      return true;
    });
  }, [vehicles, savedVehicles, filters]);

  useEffect(() => {
    if (topRef.current) topRef.current.scrollIntoView({ behavior: "smooth" });
  }, [filters.showSaved]);

  const isLoggedIn = Boolean(currentUser);

  const clearFilters = () => {
    setFilters({
      location: "",
      type: "",
      fuel: "",
      category: "",
      search: "",
      showSaved: false,
    });
    showToast("Filters cleared");
  };

  const handleViewDetails = (id) => {
    if (!isLoggedIn) {
      showToast("Please log in to view full details and contact info");
      return;
    }
    navigate(`/vehicle-details/${id}`);
  };

  const getStatusClass = (v) => {
    const status = (v.status || "").toLowerCase();
    if (status.includes("fraud") || status.includes("mislead")) return "dot-red";
    if ((v.type || "").toLowerCase().includes("for sale")) return "dot-orange";
    if ((v.type || "").toLowerCase().includes("for rent")) return "dot-blue";
    if ((v.fuel || "").toLowerCase().includes("hybrid") || (v.fuel || "").toLowerCase().includes("electric"))
      return "dot-green";
    return "dot-muted";
  };

  return (
    <div className="browse-root" ref={topRef}>
      {/* Header */}
      <div className="browse-header">
        <div className="greeting">
          <div className="greeting-left">
            <h2 className="small-title">What's up {currentUser ?.username || ""}</h2>
            <h1 className="page-title">Browse Vehicles</h1>
          </div>

          <div className="header-actions">
            <button
              className={'saved-toggle ${filters.showSaved ? "active" : ""}'}
              onClick={() => setFilters((f) => ({ ...f, showSaved: !f.showSaved }))}
            >
              {filters.showSaved ? "Showing: Saved" : "Show: All Vehicles"}
            </button>
            <button
              className="back-link"
              onClick={() => window.history.back()}
              title="Back"
            >
              ⬅ Back
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar" role="region" aria-label="Filters">
          <div className="filter-row">
            <input
              type="search"
              placeholder="Search by name, brand or model..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="filter-input"
              aria-label="Search vehicles"
            />

            <select className="filter-select" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })}>
              <option value="">All locations</option>
              {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>

            <select className="filter-select" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
              <option value="">All types</option>
              <option value="For Rent">For Rent</option>
              <option value="For Sale">For Sale</option>
            </select>

            <select className="filter-select" value={filters.fuel} onChange={(e) => setFilters({ ...filters, fuel: e.target.value })}>
              <option value="">All fuels</option>
              {fuels.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>

            <select className="filter-select" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
              <option value="">All categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            <button className="clear-btn" onClick={clearFilters}>Clear</button>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && <div className="fabra-toast">{toast}</div>}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-box">
            <h3>No vehicles match your filters</h3>
            <p>Try clearing filters or change search text.</p>
            <button className="primary-cta" onClick={clearFilters}>Clear filters</button>
          </div>
        </div>
      ) : (
        <div className="vehicle-grid">
          {filtered.map((v) => {
            const isSaved = savedVehicles.some((s) => s.id === v.id);
            return (
              <article key={v.id} className="vehicle-card" tabIndex={0}>
                {isOpen && v.images && (
  <Lightbox
    mainSrc={(v.images[photoIndex] && v.images[photoIndex].preview) || "https://via.placeholder.com/600"}
nextSrc={(v.images[(photoIndex + 1) % v.images.length]?.preview) || "https://via.placeholder.com/600"}
prevSrc={(v.images[(photoIndex + v.images.length - 1) % v.images.length]?.preview) || "https://via.placeholder.com/600"}
    onCloseRequest={() => setIsOpen(false)}
    onMovePrevRequest={() =>
      setPhotoIndex((photoIndex + v.images.length - 1) % v.images.length)
    }
    onMoveNextRequest={() =>
      setPhotoIndex((photoIndex + 1) % v.images.length)
    }
  />
)}
                <div className="card-media">
                  <div className={'status-dot ${getStatusClass(v)}'} title={v.status || v.type || ""} />
                  {v.images && v.images.length > 0 ? (
                    <div className="image-slider">
   {v.images && v.images.length>0? (
    (Array.isArray(v.images) ? v.images : []).map((img, index) => (
      <img
        key={index}
        src={img && img.preview || "https://via.placeholder.com/300"}
        alt={v.title || "Vehicle Image"}
        style={{ cursor: "pointer", marginRight: "8px" }} // add gap between images
        onClick={()=> {
          setPhotoIndex(index);
          setIsOpen(true);
        }}
      />
    ))
  ) : (
    <div className="card-image placeholder">No image</div>
  )}
</div>
                  ) : (
                    <div className="card-image placeholder">No image</div>
                  )}
                </div>

                <div className="card-body">
                  <div className="card-top">
                   <h3 className="vehicle-name">{v.name || v.title || v.brand || "Untitled Vehicle"}</h3>
                    <div className="owner-code">FABRA{String(v.id).padStart(4, "0")}</div>
                  </div>

                  <div className="vehicle-meta">
                    <div className="meta-row">
                      <div className="meta-left">
                        <div className="meta-item">{v.location || "Location not set"}</div>
<div className="meta-item">{v.date || "Recently posted"}</div>
                      </div>
                      <div className="meta-right">
                        <div className="meta-item">{v.transmission}</div>
                        <div className="meta-item">{v.fuel}</div>
                      </div>
                    </div>

                    <p className="short-desc">{v.condition} • {v.seating} seats • {v.luggage} luggage</p>

                    <div className="price-row">
                      <div className="price">
                       {v.price
  ? `LKR ${Number(v.price).toLocaleString()} (${v.priceType})`
  : "LKR price not set"}
                      </div>
                    </div>
                    {v.contact && (
  <div
    style={{
      marginTop: "6px",
      color: "#000",
      fontWeight: "600",
      fontSize: "14px",
    }}
  >
    📞 {Array.isArray(v.contact) ? v.contact.join(", ") : v.contact}
  </div>
)}
                  </div>
                </div>

                <div className="card-actions">
                  {/* ✅ Fix: view-btn text is now black */}
                  <button
                    className="view-btn"
                    onClick={() => handleViewDetails(v.id)}
                    title={!isLoggedIn ? "Login required to view details" : "View details"}
                    style={{ color: "black" }}
                  >
                    View details
                  </button>

                  <button
                    className={isSaved ? "unsave-btn" : "save-btn"}
                    onClick={() => {
                      if (!isLoggedIn) {
                        showToast("Login to save vehicles");
                        return;
                      }
                      if (isSaved) {
                        removeVehicle(v.id);
                        showToast("Removed from saved");
                      } else {
                        addVehicle(v);
                        showToast("Saved");
                      }
                    }}
                  >
                    {isSaved ? "Unsave" : "Save"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}