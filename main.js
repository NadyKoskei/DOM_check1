document.addEventListener("DOMContentLoaded", () => {
  const totalPriceElement = document.querySelector(".total");

  const updateTotalPrice = () => {
    let total = 0;

    document.querySelectorAll(".card").forEach((card) => {
      const quantity = Number(
        card.querySelector(".quantity")?.textContent || 0,
      );
      const unitPrice = Number(
        card
          .querySelector(".unit-price")
          ?.textContent.replace(/[^0-9.]/g, "") || 0,
      );

      total += quantity * unitPrice;
    });

    totalPriceElement.textContent = `${total} $`;
  };

  document.querySelectorAll(".card").forEach((card) => {
    const quantityElement = card.querySelector(".quantity");
    const plusButton = card.querySelector(".fa-plus-circle");
    const minusButton = card.querySelector(".fa-minus-circle");
    const deleteButton = card.querySelector(".fa-trash-alt");
    const heartButton = card.querySelector(".fa-heart");

    plusButton.addEventListener("click", () => {
      const currentQuantity = Number(quantityElement.textContent);
      quantityElement.textContent = currentQuantity + 1;
      updateTotalPrice();
    });

    minusButton.addEventListener("click", () => {
      const currentQuantity = Number(quantityElement.textContent);
      if (currentQuantity > 0) {
        quantityElement.textContent = currentQuantity - 1;
      }
      updateTotalPrice();
    });

    deleteButton.addEventListener("click", () => {
      const productWrapper = card.closest(".card-body");
      if (productWrapper) {
        productWrapper.remove();
      }
      updateTotalPrice();
    });

    heartButton.addEventListener("click", () => {
      heartButton.classList.toggle("text-danger");
      heartButton.classList.toggle("liked");
      heartButton.style.color = heartButton.classList.contains("liked")
        ? "#ff4d6d"
        : "#000";
    });
  });

  updateTotalPrice();
});
