from user import User

def get_user(username):
    return User.get_user(username)

user = get_user("james")
print(user)
