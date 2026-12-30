function searchFood()
{
  let search=document.getElementById("search").value.toLowerCase();
  let beautyitems=document.querySelectorAll(".beautyitem");

  beautyitems.forEach(function(beauty){
    let beautyname=beauty.querySelector("h3").textContent.toLowerCase();
   
    if(beautyname.includes(search)){
      beauty.style.display="block";

    }
    else{
      beauty.style.display="none";
  }
})

}


//start from here

//1st get data from cart

let cart=JSON.parse(localStorage.getItem("cart")) || [];

function addBeauty(name,price){
  let goods=cart.find(function(item){
    return item.name===name
  });

    if(goods){
      goods.quantity++;
    }
    else{
      let newgoods={
        name:name,
        price:price,
        quantity:1
      };

      cart.push(newgoods);
    }
    localStorage.setItem("cart",JSON.stringify(cart));

  
  alert("Beauty items successfully added");

}

function displayCart(){
  let output="";
  let subtotal=0;

  cart.forEach(function(goods,index)
{
  let itemTotal = goods.price * goods.quantity;

  subtotal=subtotal+itemTotal;

  output += `
     <tr>
        <td>${goods.name}</td>
        <td>Rs.${goods.price}</td>

        <td>
        <button onclick="changeQuantity(${index},-1)">-</button>
        ${goods.quantity}
        <button onclick="changeQuantity(${index},1)">+</button>
        <td>

        <td>
        ${itemTotal}
        </td>

        <td>
        <button onclick="removeGoods(${index})">
        Remove
        </button>
        </td>

     </tr>   
  
  `

})

let cartItems=document.getElementById("cart-items");

if(cartItems){
  cartItems.innerHTML=output;
}

let delivery=subtotal>0?40:0;
let total=subtotal+delivery;

let count=document.getElementById("item-count");
if(count){
  count.textContent=cart.length;
}

let amount=document.getElementById("subtotal-amount");
if(amount){
  amount.textContent="Rs."+subtotal;
}

let deliveryAmount=document.getElementById("delivery-amount");
if(deliveryAmount){
  deliveryAmount.textContent="Rs."+delivery;
}

let totalAmount=document.getElementById("total-amount");
if(totalAmount){
  totalAmount.textContent="Rs."+total;
}

}


function changeQuantity(index,value){
  cart[index].quantity=cart[index].quantity+value;
  if(cart[index].quantity===0){
    cart.splice(index,1);
  }
  localStorage.setItem("cart",JSON.stringify(cart));

  displayCart();
}

function removeGoods(index){
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));

  displayCart();
}

function clearCart(){
  cart=[];
  localStorage.setItem("cart",JSON.stringify(cart));
  displayCart();
  
}

let clearButton=document.getElementById("clear-cart");
if(clearButton){
  clearButton.addEventListener("click",clearCart);
}

displayCart();

