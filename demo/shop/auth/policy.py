def allowed(action, roles):
    if action == 'read':
        return 'reader' in roles or 'admin' in roles
    return 'admin' in roles
