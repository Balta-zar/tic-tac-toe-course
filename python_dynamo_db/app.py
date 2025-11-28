from user import User
from game import Game

def get_user(username):
    return User.get_user(username)

def get_game(username, game_id):
    return Game.get_game(username, game_id)

def get_user_playing_games(username):
    user = get_user(username)
    return user.get_playing_games()

# user = get_user("james")
# print(user)

# game = get_game("james", "aaaaaa")

# james = get_user("james")
# games = james.get_finished_games()
# print(games)

# games = get_user_playing_games("james")
# print(games)

# open_games = Game.get_open_games()
# print(open_games)

# connected_users = User.get_connected_users()
# print(connected_users)

james = get_user("james")
opponents = james.get_opponents()
print(opponents)
