
    fetch("https://fakestoreapi.in/api/products")
      .then(function(response){
        return response.json()
      })
      .then(function(data){
        const products = data.products;

        const container = document.getElementById("productContainer");

        for(var i =0;i<products.length;i++){
          var product=products[i]

          const card = document.createElement("div");
          card.className = "card";

          const title = document.createElement("h3");
          title.textContent = product.title;

          const price = document.createElement("p");
          price.textContent = `Price: $${product.price}`;

          card.appendChild(title);
          card.appendChild(price);
          container.appendChild(card);
        }
        });