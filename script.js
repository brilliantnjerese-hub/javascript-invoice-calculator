function calculate(){

    let price = +document.getElementById("price").value;
    let qty = +document.getElementById("qty").value;

    let sub = price * qty;
    let tax = sub * 0.16;
    let total = sub + tax;

    document.getElementById("sub").innerText = sub.toFixed(2);
    document.getElementById("tax").innerText = tax.toFixed(2);
    document.getElementById("total").innerText = total.toFixed(2);
}