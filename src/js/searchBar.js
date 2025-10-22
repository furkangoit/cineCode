export class SearchBar {
  constructor(containerSelector, callbacks = {}) {
    this.container = document.querySelector(containerSelector);
    if (!this.container) {
      console.error(`Container "${containerSelector}" bulunamadı!`);
      return;
    }

    this.onSearch = callbacks.onSearch || (() => {});
    this.onClear = callbacks.onClear || (() => {});

    this.searchQuery = '';
    this.selectedYear = '';

    this.init();
  }

  init() {
    this.render();
    this.cacheElements();
    this.attachEventListeners();
  }

  render() {
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

    this.container.innerHTML = `
      <form class="search-form" id="searchForm">
        <div class="search-input-wrapper">
          <input
            type="text"
            class="search-input"
            id="searchInput"
            placeholder="Film ara..."
            autocomplete="off"
          />
          <button
            type="button"
            class="clear-button hidden"
            id="clearButton"
            aria-label="Aramayı temizle"
          >
            ✕
          </button>
        </div>

        <select class="year-select" id="yearSelect">
          <option value="">Tüm Yıllar</option>
          ${years.map(year => `<option value="${year}">${year}</option>`).join('')}
        </select>

        <button type="submit" class="search-button" id="searchButton">
          Ara
        </button>
      </form>
    `;
  }

  cacheElements() {
    this.form = this.container.querySelector('#searchForm');
    this.input = this.container.querySelector('#searchInput');
    this.clearBtn = this.container.querySelector('#clearButton');
    this.yearSelect = this.container.querySelector('#yearSelect');
  }

  attachEventListeners() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    this.input.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.toggleClearButton();

      if (!this.searchQuery.trim()) {
        this.handleClear();
      }
    });

    this.clearBtn.addEventListener('click', () => {
      this.handleClear();
    });

    this.yearSelect.addEventListener('change', (e) => {
      this.selectedYear = e.target.value;
      if (this.searchQuery.trim()) {
        this.handleSubmit();
      }
    });
  }

  handleSubmit() {
    const query = this.searchQuery.trim();
    if (query) {
      this.onSearch(query, this.selectedYear);
    }
  }

  handleClear() {
    this.searchQuery = '';
    this.selectedYear = '';
    this.input.value = '';
    this.yearSelect.value = '';
    this.toggleClearButton();
    this.onClear();
  }

  toggleClearButton() {
    if (this.searchQuery) {
      this.clearBtn.classList.remove('hidden');
    } else {
      this.clearBtn.classList.add('hidden');
    }
  }

  reset() {
    this.handleClear();
  }
}