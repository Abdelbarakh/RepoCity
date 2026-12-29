from database.orders import list_orders, save_order
def get_orders():
    return list_orders()
def post_order(order):
    if order:
        return save_order(order)
    return None
