from api.orders import get_orders
def test_empty():
    assert get_orders() == []
