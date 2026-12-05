import { initLayout } from './layout.js';
import { loadData } from '../utils/data.js';
import { renderOrderSection } from '../components/order-form.js';

async function init() {
  const [bisnis, katalog, cabang] = await Promise.all([
    initLayout('pemesanan'),
    loadData('produk'),
    loadData('cabang').catch(() => []),
  ]);
  renderOrderSection(document.querySelector('#order-section'), katalog.produk, bisnis.pembayaran, katalog.kategori, cabang);
}

init().catch((err) => console.error(err));