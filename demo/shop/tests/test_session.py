from api.session import create_session
def test_missing_user():
    assert create_session("demo","invalid") is None
