function map(head, f) {
  if (head === null) {
    return null;
  }
  
  const newHead = new Node(f(head.data));
  let current = head.next;
  let newCurrent = newHead;
  
  while (current !== null) {
    newCurrent.next = new Node(f(current.data));
    newCurrent = newCurrent.next;
    current = current.next;
  }
  
  return newHead;
}