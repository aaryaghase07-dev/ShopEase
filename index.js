const express=require("express");
const app=express();
const path=require("path");

let port=3000;
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname, "public")));

const products=require("./data.json");

app.get("/",(req,res)=>{
    res.render("home.ejs",{products});
});

app.get("/products/:id", (req, res) => {

    let { id } = req.params;

    let product = products.find((p) => p.id == id);

    res.render("product-detail", { product });

});

app.get("/cart",(req,res)=>{
    res.render("cart.ejs");
});

app.get("/checkout",(req,res)=>{
    res.render("checkout.ejs");
});

app.get("/my-order",(req,res)=>{
    res.render("my-order.ejs");
})
app.get("/signup",(req,res)=>{
    res.render("signup.ejs");
});
app.get("/login", (req, res) => {
    res.render("login");
});


app.listen(port,(req,res)=>{
    console.log("app is listening");
})