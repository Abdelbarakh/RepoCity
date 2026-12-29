from auth.permissions import can_read
def test_anonymous():
    assert not can_read(None,None)
