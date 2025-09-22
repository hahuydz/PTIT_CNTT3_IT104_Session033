import React, { useState } from "react";
import bread from "../images/bread.jpg";
import pizza from "../images/pizza.jpg";
import cake from "../images/cake.jpg";
import hamburger from "../images/hamburger.jpg";
import { useDispatch, useSelector } from "react-redux";
import type { Product } from "../interface/interface";

const data = [
  {
    id: 1,
    name: "Pizza",
    quantity: 15,
    price: 30,
    description: "pizza",
    image: pizza,
  },
  {
    id: 2,
    name: "Hamburger",
    quantity: 1,
    price: 10,
    description: "hamburger",
    image: hamburger,
  },
  {
    id: 3,
    name: "Bread",
    quantity: 5,
    price: 20,
    description: "bread",
    image: bread,
  },
  {
    id: 4,
    name: "Cake",
    quantity: 5,
    price: 10,
    description: "cake",
    image: cake,
  },
];

export default function ListProduct() {
  // state luu quantity
  // định nghĩa hàm onChange cho input
  // định nghĩa hàm onClick cho nút add to cart
  // dispatch yêu cầu ADD + payload (id sản phẩm, quantity người dùng mua)

  const dispatch = useDispatch();
  //   const [quantity, setQuantity] = useState<number>(1);

  const cart: Product[] = useSelector((state: any) => state.cart);
  const [quantities, setQuantities] = useState<{ [id: number]: number }>({});

  const handleChange = (id: number, value: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, value),
    }));
  };
  const handleAddToCart = (product: (typeof data)[number]) => {
    // const payload = {
    //   id: productId,
    //   quantity,
    // };
    const inCartQty = cart.find((e) => e.id === product.id)?.quantity ?? 0;
    if (inCartQty + 1 > product.quantity) {
      alert("Qua so luong trong kho");
      return;
    }
    dispatch({
      type: "ADD",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantities[product.id] ?? 1,
      },
    });
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h1 className="panel-title">List Products</h1>
        </div>

        <div className="panel-body" id="list-product">
          {data.map((item) => (
            <div
              key={item.id}
              className="media product"
              style={{ marginBottom: 16 }}
            >
              <div className="media-left">
                <a href="#">
                  <img
                    className="media-object"
                    src={item.image}
                    alt={item.name}
                    style={{ width: 100, height: 100, objectFit: "cover" }}
                  />
                </a>
              </div>

              <div className="media-body">
                <h4 className="media-heading">{item.name}</h4>

                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                  dicta asperiores veniam repellat unde debitis quisquam magnam
                  magni ut deleniti!
                </p>

                <input
                  name={`quantity-product-${item.id}`}
                  type="number"
                  min={1}
                  value={quantities[item.id] ?? 1}
                  style={{ width: 80, marginRight: 8 }}
                  onChange={(e) =>
                    handleChange(item.id, parseInt(e.target.value) || 1)
                  }
                />

                <span
                  className="price"
                  style={{
                    backgroundColor: "red",
                    cursor: "pointer",
                    padding: "4px 8px",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "gray")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "red")
                  }
                  onClick={() => handleAddToCart(item)}
                >
                  {item.price} USD
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}