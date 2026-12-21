(() => {
  const panel = document.querySelector('#calculo');
  const fields = [...panel.querySelectorAll('input')];
  const amount = new Intl.NumberFormat('es-MX', {style:'currency', currency:'MXN'});
  function calculate() {
    const [qty, cost, sale, extra] = fields.map(input => input.valueAsNumber);
    const out = panel.querySelector('output');
    out.textContent = 'Revisa los importes y cantidades. Usa valores positivos y completos.';
    if (fields.some(input => !input.validity.valid || !Number.isFinite(input.valueAsNumber) || input.valueAsNumber > 1e9)) return;
    if (fields.length === 3) {
      if (!cost || !sale) return;
      const services = Math.ceil(Math.round(qty * 100) / Math.round(cost * 100));
      if (!Number.isSafeInteger(services)) return;
      out.textContent = services + ' servicios · ' + Math.ceil(services / sale) + ' días de trabajo';
    } else {
      if (!qty) return;
      const total = qty * cost + extra;
      const profit = qty * sale - total;
      out.textContent = 'Costo del lote ' + amount.format(total) + ' · Resultado estimado ' +
        amount.format(profit) + (sale ? ' · Margen sobre venta ' + (profit / (qty * sale) * 100).toFixed(1) + '%' : '');
    }
  }
  panel.addEventListener('input', calculate);
  calculate();
})();
