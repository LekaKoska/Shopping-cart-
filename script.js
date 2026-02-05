const buttons = document.querySelectorAll("button");
let cart = [];
let allTotal = 0;
const message = document.querySelector("#message p");

buttons.forEach((button) => {
	button.addEventListener("click", function () {
		const product = button.closest(".product");
		const amount = product.querySelector("#amount").value;
		const name = product.querySelector("#name").textContent;
		let price = product.querySelector(".price");
		const priceText = price.textContent;
		price = Number(priceText.replace("$", "")); // 3 , 4 NUMBER
		const amountValue = Number(amount);
		let stock = product.querySelector("#stock");
		const stockValue = Number(stock.value);

		if (amountValue > stockValue) {
			message.textContent = "Nemamo dovoljno proizvoda na stanju!";
			setTimeout(() => {
				message.textContent = "";
			}, 2000);
			message.classList.add("error");
			return;
		} else if (amountValue == 0 || stockValue == 0) {
			return;
		}
		let updatedStock = stockValue - amountValue;
		stock.value = updatedStock;
		const total = amountValue * price;
		message.textContent = "Proizvod dodat u korpu";
		setTimeout(() => {
			message.textContent = "";
		}, 2000);

		cart.push({
			name: name,
			amount: amountValue,
			price: price,
			total: total,
		});

		const finalCart = document.querySelector(".cart");
		const cartOutput = finalCart.querySelector("#amountOfCart");

		cartOutput.textContent = "";

		cart.forEach((item) => {
			cartOutput.innerHTML +=
				"<br>" +
				`Proizvod: ${item.name}, Količina: ${item.amount}, Cena: $${item.total}\n` +
				"</br>";
		});
		allTotal += total;
		const totalAmount = finalCart.querySelector("#totalAmount");
		totalAmount.textContent = `Ukupno: $${allTotal}`;
	});
});
