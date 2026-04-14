const ItemFilters = ({ filters, metadata, onChange, onReset }) => (
  <section className="panel filter-panel">
    <div className="filter-grid">
      <label>
        Keyword
        <input
          name="search"
          value={filters.search}
          onChange={onChange}
          placeholder="Search title or description"
        />
      </label>

      <label>
        Category
        <select name="category" value={filters.category} onChange={onChange}>
          <option value="">All</option>
          {metadata.categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        Status
        <select name="status" value={filters.status} onChange={onChange}>
          <option value="">All</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
          <option value="claimed">Claimed</option>
          <option value="verified">Verified</option>
        </select>
      </label>

      <label>
        Report Type
        <select name="reportType" value={filters.reportType} onChange={onChange}>
          <option value="">All</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </label>

      <label>
        Location
        <select name="location" value={filters.location} onChange={onChange}>
          <option value="">All</option>
          {metadata.locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </label>

      <label>
        Date From
        <input type="date" name="dateFrom" value={filters.dateFrom} onChange={onChange} />
      </label>

      <label>
        Date To
        <input type="date" name="dateTo" value={filters.dateTo} onChange={onChange} />
      </label>

      <label>
        Sort
        <select name="sort" value={filters.sort} onChange={onChange}>
          <option value="latest">Latest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </label>
    </div>

    <button type="button" className="ghost-button" onClick={onReset}>
      Reset filters
    </button>
  </section>
);

export default ItemFilters;
