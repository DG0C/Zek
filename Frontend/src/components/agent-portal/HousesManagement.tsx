import { useState } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import { PinIcon } from "../common/Icons"
import type { Agent, Property } from "../../types"

interface HousesManagementProps {
  currentAgent?: Agent
  onOpenUploadModal: () => void
}

export default function HousesManagement({
  currentAgent,
  onOpenUploadModal,
}: HousesManagementProps) {
  const { properties, updateProperty, deleteProperty } = useProperties()
  const { navigate } = useRouter()

  const [filterPurpose, setFilterPurpose] =
    useState<"All" | "My Assigned" | "For Sale" | "For Rent">("All")
  const [filterStatus, setFilterStatus] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")

  const isAssignedToCurrent = (p: Property) =>
    Boolean(
      currentAgent &&
        p.agent &&
        (p.agent.id === currentAgent.id ||
          p.agent.agentIdNumber === currentAgent.agentIdNumber),
    )

  const filtered = properties.filter((p) => {
    const matchesPurpose =
      filterPurpose === "All" ||
      (filterPurpose === "My Assigned" && isAssignedToCurrent(p)) ||
      (filterPurpose === "For Sale" && p.purpose !== "For Rent") ||
      (filterPurpose === "For Rent" && p.purpose === "For Rent")

    const currentStatus = p.status || "Available"
    const matchesStatus =
      filterStatus === "All" || currentStatus === filterStatus

    const matchesSearch = `${p.title} ${p.location} ${p.type} ${p.price}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    return matchesPurpose && matchesStatus && matchesSearch
  })

  const forSaleCount = properties.filter((p) => p.purpose !== "For Rent").length
  const forRentCount = properties.filter((p) => p.purpose === "For Rent").length
  const myAssignedCount = properties.filter(isAssignedToCurrent).length
  const availableCount = properties.filter(
    (p) => !p.status || p.status === "Available",
  ).length

  const handleStatusChange = (
    id: number,
    status: "Available" | "Under Offer" | "Sold" | "Rented",
  ) => {
    updateProperty(id, { status })
  }

  const handleDelete = (id: number, title: string) => {
    if (
      window.confirm(
        `Are you sure you want to remove "${title}" from the listings?`,
      )
    ) {
      deleteProperty(id)
    }
  }

  return (
    <section className="houses-management-section">
      <div className="section-toolbar">
        <div>
          <h2>Available Houses &amp; Listings</h2>
          <p>
            Manage your Akure property portfolio, update listing statuses, or
            publish new available houses.
          </p>
        </div>

        <button
          type="button"
          className="upload-trigger-btn"
          onClick={onOpenUploadModal}
        >
          <svg
            fill="none"
            height="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="18"
          >
            <line x1="12" x2="12" y1="5" y2="19" />
            <line x1="5" x2="19" y1="12" y2="12" />
          </svg>
          <span>Upload Available House</span>
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="houses-quick-metrics">
        <div className="mini-metric-pill">
          <span>Total Houses</span>
          <strong>{properties.length}</strong>
        </div>
        <div className="mini-metric-pill">
          <span>Active Available</span>
          <strong className="text-emerald">{availableCount}</strong>
        </div>
        <div className="mini-metric-pill">
          <span>For Sale</span>
          <strong>{forSaleCount}</strong>
        </div>
        <div className="mini-metric-pill">
          <span>For Rent</span>
          <strong>{forRentCount}</strong>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="houses-filters-bar">
        <div className="filter-pills">
          <button
            type="button"
            className={filterPurpose === "All" ? "active" : ""}
            onClick={() => setFilterPurpose("All")}
          >
            All Listings ({properties.length})
          </button>
          {currentAgent && (
            <button
              type="button"
              className={filterPurpose === "My Assigned" ? "active" : ""}
              onClick={() => setFilterPurpose("My Assigned")}
            >
              My Assigned ({myAssignedCount})
            </button>
          )}
          <button
            type="button"
            className={filterPurpose === "For Sale" ? "active" : ""}
            onClick={() => setFilterPurpose("For Sale")}
          >
            For Sale ({forSaleCount})
          </button>
          <button
            type="button"
            className={filterPurpose === "For Rent" ? "active" : ""}
            onClick={() => setFilterPurpose("For Rent")}
          >
            For Rent ({forRentCount})
          </button>
        </div>

        <div className="filter-controls">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter-select"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Under Offer">Under Offer</option>
            <option value="Sold">Sold</option>
            <option value="Rented">Rented</option>
          </select>

          <div className="search-input-wrap">
            <input
              type="text"
              placeholder="Search by title, location, type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
              >
                &times;
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Listings Table / Cards */}
      {filtered.length > 0 ? (
        <div className="houses-grid">
          {filtered.map((house: Property) => {
            const currentStatus = house.status || "Available"
            const isForRent = house.purpose === "For Rent"

            return (
              <article key={house.id} className="house-admin-card">
                <div className="house-card-media">
                  <img src={house.image} alt={house.title} />
                  <span
                    className={`purpose-tag ${
                      isForRent ? "tag-rent" : "tag-sale"
                    }`}
                  >
                    {isForRent ? "For Rent" : "For Sale"}
                  </span>
                  <span
                    className={`status-badge status-${currentStatus.toLowerCase().replace(" ", "-")}`}
                  >
                    {currentStatus}
                  </span>
                </div>

                <div className="house-card-body">
                  <div className="house-loc">
                    <PinIcon />
                    <span>{house.location}</span>
                  </div>

                  <h3>{house.title}</h3>

                  <div className="house-specs-row">
                    <span>{house.beds} Beds</span>
                    <span>{house.baths || house.beds} Baths</span>
                    <span>{house.area}</span>
                    <span>{house.type}</span>
                  </div>

                  <div className="house-price-row">
                    <div>
                      <small>{isForRent ? "Rental Fee" : "Asking Price"}</small>
                      <strong>{house.price}</strong>
                    </div>
                    <div>
                      <small>Expected Yield</small>
                      <span className="yield-badge">{house.yield}</span>
                    </div>
                  </div>

                  <div
                    style={{
                      marginBottom: "10px",
                      padding: "6px 10px",
                      borderRadius: "6px",
                      background: house.agent ? "#f2f7f0" : "#fffbeb",
                      border: house.agent
                        ? "1px solid #d4e4d0"
                        : "1px solid #fde68a",
                      fontSize: "8px",
                      color: house.agent ? "#154515" : "#92400e",
                    }}
                  >
                    {house.agent ? (
                      <>
                        Assigned by Admin: <strong>{house.agent.name}</strong> (
                        {house.agent.agentIdNumber})
                      </>
                    ) : (
                      <>Unassigned — Awaiting Owner / Admin Assignment</>
                    )}
                  </div>

                  <div className="house-actions-row">
                    <div className="status-dropdown-wrap">
                      <label htmlFor={`status-${house.id}`}>Status:</label>
                      <select
                        id={`status-${house.id}`}
                        value={currentStatus}
                        onChange={(e) =>
                          handleStatusChange(
                            house.id,
                            e.target
                              .value as "Available" | "Under Offer" | "Sold" | "Rented",
                          )
                        }
                      >
                        <option value="Available">Available</option>
                        <option value="Under Offer">Under Offer</option>
                        <option value="Sold">Sold</option>
                        <option value="Rented">Rented</option>
                      </select>
                    </div>

                    <div className="action-buttons">
                      <button
                        type="button"
                        className="btn-view-live"
                        onClick={() => navigate(`/property/${house.id}`)}
                        title="View live page"
                      >
                        Live View &rarr;
                      </button>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDelete(house.id, house.title)}
                        title="Delete listing"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-houses-box">
          <svg
            fill="none"
            height="40"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            width="40"
          >
            <path d="m3 11 9-8 9 8v9h-6v-6H9v6H3v-9Z" />
          </svg>
          <h3>No properties match your filter</h3>
          <p>Try clearing search keywords or upload a new house listing.</p>
          <button
            type="button"
            className="upload-trigger-btn"
            onClick={onOpenUploadModal}
          >
            + Upload Available House
          </button>
        </div>
      )}
    </section>
  )
}
