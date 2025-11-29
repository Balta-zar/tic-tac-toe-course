from user import User
from game import Game


# new_user = User("john")
# new_user.create_user()

# new_game = Game("john")
# new_game.create_game()


john = User.get_user("john")
john.connection_id = "some_new_conn_id"
john.disconnect()
