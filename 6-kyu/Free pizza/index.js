function pizzaRewards(customers, minOrders, minPrice) {
  const eligibleCustomers = [];
  
  for (const [customerName, orders] of Object.entries(customers)) {
    const qualifyingOrders = orders.filter(price => price >= minPrice);
    
    if (qualifyingOrders.length >= minOrders) {
      eligibleCustomers.push(customerName);
    }
  }
  
  return eligibleCustomers;
}