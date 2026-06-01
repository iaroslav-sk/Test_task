
    function escapeRegExp(value) {
      return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function highlightKeywords(text, regex) {
      return text.replace(regex, match => `<span class="keyword">${match}</span>`);
    }

    function scanTable(table, regex) {
      const rows = Array.from(table.tBodies[0].rows);
      rows.forEach(row => {
        let hasMatch = false;

        Array.from(row.cells).forEach(cell => {
          const originalText = cell.textContent;
          const highlightedHtml = highlightKeywords(originalText, regex);

          if (highlightedHtml !== originalText) {
            hasMatch = true;
            cell.innerHTML = highlightedHtml;
          }
        });

        row.dataset.hasKeyword = hasMatch ? 'true' : 'false';
      });
    }

    function toggleRows(table, checked) {
      Array.from(table.tBodies[0].rows).forEach(row => {
        const keep = row.dataset.hasKeyword === 'true' || !checked;
        row.style.display = keep ? '' : 'none';
      });
    }

    window.addEventListener('load', () => {
      const keywords = ['ОСББ', 'Динамо', 'Понеділок'];
      const regex = new RegExp(`(${keywords.map(escapeRegExp).join('|')})`, 'gi');
      const table = document.getElementById('data-table');
      const checkbox = document.getElementById('show-keywords-only');

      if (!table) return;

      scanTable(table, regex);

      checkbox.addEventListener('change', () => {
        toggleRows(table, checkbox.checked);
      });
    });
