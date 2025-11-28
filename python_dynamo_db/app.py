from client import db_client

def get_user(username):
    return db_client.query_by_pk_and_sk(f"user#{username}", f"user#{username}")

user = get_user("james")
print(user)
