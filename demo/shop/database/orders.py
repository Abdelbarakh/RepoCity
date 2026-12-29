def list_orders():
    return []
def save_order(order):
    if not order:
        raise ValueError("Empty order")
    return order
