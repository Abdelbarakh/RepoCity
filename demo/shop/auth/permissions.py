def can_read(user, resource):
    if user is None:
        return False
    return resource.owner == user.id
