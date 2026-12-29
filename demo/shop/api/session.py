from auth.service import login
def create_session(username, password):
    return login(username, password)
