document.addEventListener("DOMContentLoaded", () => {
  const targetNode = document.body;

  let badgeVisible = false;

  const observer = new MutationObserver(() => {
    const badge = document.querySelector(".final-sale-badge");

    if (badge && !badgeVisible) {
      const itemMapper = document.querySelector('.discount-text');
      if (itemMapper) {
        itemMapper.style.display = "block";
      }
      badgeVisible = true;
    } else if (!badge && badgeVisible) {
      
     const itemMapper = document.querySelector('.discount-text');
      if (itemMapper) {
        itemMapper.style.display = "none";
      }
      badgeVisible = false;
    }
  });

  observer.observe(targetNode, {
    childList: true,
    subtree: true,
  });
});