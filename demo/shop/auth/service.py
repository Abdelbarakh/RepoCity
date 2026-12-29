from database.users import get_user
from auth.tokens import issue_token
def login(username, password):
    user = get_user(username)
    if user is None:
        return None
    if not user.check_password(password):
        return None
    return issue_token(user)
