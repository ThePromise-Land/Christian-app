let cart = JSON.parse(localStorage.getItem('P-LAND-CART')) || [];

const cartCountElement = document.getElementById('cart-count');
const addBtn = document.querySelectorAll('.btn3');
const cartNavBtn = document.querySelector('.btn-cart-nav');


addBtn.forEach((button) => {
    button.addEventListener('click', (event) => {
        
        let productBox = event.target.parentElement;

       
        let title = productBox.querySelector('.p2').innerText; 
        let version = productBox.querySelector('.p3').innerText; 
        let price = productBox.querySelector('.p4').innerText; 

        let selectedProduct = {
            name: title + " (" + version + ")",
            price: price
        };

        cart.push(selectedProduct);

        localStorage.setItem('P-LAND-CART', JSON.stringify(cart));

        updateCartCount();
        
        alert(title + " added to your bag!");
    });
});

function updateCartCount() {
    if(cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
}

updateCartCount();


function displayCart() {
   
    let cartItemsContainer = document.getElementById('cart-items-list');
    let totalPriceElement = document.getElementById('total-price');

    if (cartItemsContainer) {
       
        cartItemsContainer.innerHTML = "";
        let total = 0;

        
        cart.forEach((item, index) => {
            
            let itemDiv = document.createElement('div');
            itemDiv.className = "cart-item-row";
            
            itemDiv.innerHTML = `
                <p><strong>${item.name}</strong> - ${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            `;
            
            cartItemsContainer.appendChild(itemDiv);

            let priceValue = parseFloat(item.price.replace('R', '').trim());
            total += priceValue;
        });

        if (totalPriceElement) {
            totalPriceElement.innerText = total.toFixed(2);
        }
    }
}

function removeItem(index) {
    cart.splice(index, 1); 
    localStorage.setItem('P-LAND-CART', JSON.stringify(cart)); 
    displayCart(); // 
    
    updateCartCount(); 
}

displayCart();