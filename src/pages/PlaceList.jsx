import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button, Row, Col, Pagination, Modal, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const PlaceList = () => {
  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const placesPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://127.0.0.1:8000/api/places/")
      .then((res) => {
        setPlaces(res.data);
        setFilteredPlaces(res.data);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(res.data.map(place => place.category).filter(Boolean))];
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    
    if (category === "All") {
      setFilteredPlaces(places);
    } else {
      setFilteredPlaces(places.filter(place => place.category === category));
    }
    setShowModal(false);
  };

  const indexOfLastPlace = currentPage * placesPerPage;
  const indexOfFirstPlace = indexOfLastPlace - placesPerPage;
  const currentPlaces = filteredPlaces.slice(indexOfFirstPlace, indexOfLastPlace);
  const totalPages = Math.ceil(filteredPlaces.length / placesPerPage);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <style>{`
        .place-list-header {
          text-align: center;
          margin-bottom: 3rem;
          position: relative;
        }
        
        .place-list-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .place-list-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
        }

        .filter-section {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .filter-btn {
          border: none;
          border-radius: 12px;
          padding: 0.75rem 2rem;
          font-weight: 600;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        .filter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .active-filter-badge {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          color: white;
        }
        
        .place-card {
          border: none;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          background: white;
        }
        
        .place-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }
        
        .place-card-img-wrapper {
          position: relative;
          overflow: hidden;
          height: 220px;
        }
        
        .place-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .place-card:hover .place-card-img {
          transform: scale(1.1);
        }
        
        .place-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .place-card:hover .place-card-overlay {
          opacity: 1;
        }

        .category-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.95);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #667eea;
          z-index: 1;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .place-card-body {
          padding: 1.5rem;
        }
        
        .place-card-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 0.75rem;
        }
        
        .place-card-district {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #6c757d;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          padding: 0.4rem 0.8rem;
          background: #f8f9fa;
          border-radius: 20px;
        }
        
        .place-card-district::before {
          content: "📍";
          font-size: 1rem;
        }
        
        .place-card-btn {
          width: 100%;
          border: none;
          border-radius: 10px;
          padding: 0.75rem;
          font-weight: 600;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .place-card-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s ease;
        }
        
        .place-card-btn:hover::before {
          left: 100%;
        }
        
        .place-card-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
        }

        .category-modal .modal-content {
          border-radius: 20px;
          border: none;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        }

        .category-modal .modal-header {
          border-bottom: 2px solid #f0f0f0;
          padding: 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 20px 20px 0 0;
        }

        .category-modal .modal-title {
          font-weight: 700;
          font-size: 1.5rem;
        }

        .category-modal .btn-close {
          filter: brightness(0) invert(1);
        }

        .category-modal .modal-body {
          padding: 2rem;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }

        .category-item {
          padding: 1.5rem;
          border-radius: 12px;
          border: 2px solid #e0e0e0;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background: white;
        }

        .category-item:hover {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea10 0%, #764ba210 100%);
          transform: translateY(-4px);
          box-shadow: 0 6px 16px rgba(102, 126, 234, 0.2);
        }

        .category-item.active {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .category-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .category-name {
          font-weight: 600;
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }

        .category-count {
          font-size: 0.9rem;
          opacity: 0.8;
        }
        
        .custom-pagination {
          margin-top: 3rem;
        }
        
        .custom-pagination .page-link {
          border: none;
          color: #667eea;
          font-weight: 600;
          margin: 0 0.25rem;
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        .custom-pagination .page-item.active .page-link {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }
        
        .custom-pagination .page-link:hover {
          background-color: #f0f0f0;
          transform: translateY(-2px);
        }
        
        .custom-pagination .page-item.disabled .page-link {
          background-color: transparent;
          color: #ccc;
        }
        
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: #6c757d;
        }
        
        .empty-state-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        
        @media (max-width: 768px) {
          .place-list-title {
            font-size: 2rem;
          }
          
          .place-card-img-wrapper {
            height: 180px;
          }

          .category-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="place-list-header">
        <h1 className="place-list-title">Discover Amazing Places</h1>
        <p className="place-list-subtitle">
          Explore {places.length} wonderful destinations
        </p>

        <div className="filter-section">
          <Button className="filter-btn" onClick={() => setShowModal(true)}>
            🔍 Filter by Category
          </Button>
          {selectedCategory !== "All" && (
            <Badge className="active-filter-badge">
              {selectedCategory} ({filteredPlaces.length})
            </Badge>
          )}
        </div>
      </div>

      {/* Category Filter Modal */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        centered 
        size="lg"
        className="category-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Choose a Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="category-grid">
            <div 
              className={`category-item ${selectedCategory === "All" ? "active" : ""}`}
              onClick={() => handleCategoryFilter("All")}
            >
              <div className="category-icon">🌍</div>
              <div className="category-name">All Places</div>
              <div className="category-count">{places.length} places</div>
            </div>
            
            {categories.map((category) => {
              const count = places.filter(p => p.category === category).length;
              const categoryIcons = {
                'Temple': '🛕',
                'Beach': '🏖️',
                'Mountain': '⛰️',
                'Park': '🌳',
                'Museum': '🏛️',
                'Historical': '🏰',
                'Adventure': '🎢',
                'Nature': '🌿',
                'Restaurant': '🍽️',
                'Shopping': '🛍️'
              };
              const icon = categoryIcons[category] || '📍';
              
              return (
                <div 
                  key={category}
                  className={`category-item ${selectedCategory === category ? "active" : ""}`}
                  onClick={() => handleCategoryFilter(category)}
                >
                  <div className="category-icon">{icon}</div>
                  <div className="category-name">{category}</div>
                  <div className="category-count">{count} places</div>
                </div>
              );
            })}
          </div>
        </Modal.Body>
      </Modal>

      {currentPlaces.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🗺️</div>
          <h3>No places found</h3>
          <p>Try selecting a different category!</p>
        </div>
      ) : (
        <>
          <Row className="g-4">
            {currentPlaces.map((place) => (
              <Col lg={4} md={6} key={place.id}>
                <Card className="place-card">
                  <div className="place-card-img-wrapper">
                    {place.category && (
                      <div className="category-badge">{place.category}</div>
                    )}
                    <Card.Img
                      variant="top"
                      src={
                        place.image.startsWith("http")
                          ? place.image
                          : `http://127.0.0.1:8000${place.image}`
                      }
                      className="place-card-img"
                      alt={place.name}
                    />
                    <div className="place-card-overlay"></div>
                  </div>
                  <Card.Body className="place-card-body">
                    <Card.Title className="place-card-title">
                      {place.name}
                    </Card.Title>
                    <div className="place-card-district">
                      {place.district}
                    </div>
                    <Button
                      variant="primary"
                      className="place-card-btn"
                      onClick={() => navigate(`/places/detail/${place.id}`)}
                    >
                      Explore Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {totalPages > 1 && (
            <Pagination className="justify-content-center custom-pagination">
              <Pagination.Prev
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              />
              {[...Array(totalPages)].map((_, index) => (
                <Pagination.Item
                  key={index}
                  active={index + 1 === currentPage}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              />
            </Pagination>
          )}
        </>
      )}
    </div>
  );
};

export default PlaceList;