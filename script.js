const cardsGallery = document.querySelector('.card-gallery');

async function getProducts() {
  try {
    const req = await fetch('https://fakestoreapi.com/products');
    if (!req.ok) {
      throw new Error('Failed to fetch products');
    }

    const products = await req.json();
    renderProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}

function renderProducts(products) {
  cardsGallery.innerHTML = '';

  products.forEach((product) => {
    cardsGallery.innerHTML += `
      <div class="card bg-white rounded-lg shadow-lg p-5 border border-gray-200 flex flex-col justify-between">
        <div class="card-image w-full h-52 mb-4">
          <img src="${product.image}" alt="${product.title}" class="w-full h-full object-contain" />
        </div>
        <div class="card-description flex flex-col gap-1 mb-5">
          <div class="card-title flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold line-clamp-1">${product.title}</h2>
            <div class="card-rating flex items-center gap-1 justify-center">
              <i class="ph ph-star text-[#549790]"></i>
              <span class="card-rating">${product.rating.rate}</span>
            </div>
          </div>
          <p class="card-description-text text-sm text-gray-500 line-clamp-2">
            ${product.description}
          </p>
          <div class="product sizes flex items-center gap-2 mt-4">
            <span class="size border border-gray-400 px-5 py-1 text-gray-400 rounded-lg cursor-pointer select-none">S</span>
            <span class="size border border-gray-400 px-5 py-1 text-gray-400 rounded-lg cursor-pointer select-none">M</span>
            <span class="size border border-gray-400 px-5 py-1 text-gray-400 rounded-lg cursor-pointer select-none">L</span>
          </div>
        </div>
        <div class="card-bottom flex items-center justify-between">
          <p class="card-price font-bold text-md">${Number(product.price).toFixed(2)}€</p>
          <button class="btn uppercase text-[#549790] py-2 px-4 rounded-2xl border border-[#549790]">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

cardsGallery.addEventListener('click', (e) => {
  const clickedSize = e.target.closest('.size');
  if (!clickedSize) return;

  const sizesContainer = clickedSize.closest('.sizes');
  sizesContainer.querySelectorAll('.size').forEach((s) => {
    s.classList.remove('bg-[#549790]', 'text-white', 'border-[#549790]');
    s.classList.add('border-gray-400', 'text-gray-400');
  });

  clickedSize.classList.remove('border-gray-400', 'text-gray-400');
  clickedSize.classList.add('bg-[#549790]', 'text-white', 'border-[#549790]');
});

getProducts();