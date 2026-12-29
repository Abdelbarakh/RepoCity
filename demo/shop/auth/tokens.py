import secrets
def issue_token(user):
    return secrets.token_urlsafe(32)
