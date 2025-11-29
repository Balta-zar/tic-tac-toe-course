from client import db_client
from game import Game

class User:
    def __init__(self, username, connection_id="", gsi_status="user_disconnected",
                 x_played=0, x_won=0, x_draw=0, o_played=0, o_won=0, o_draw=0, points=0):
        self.username = username
        self.connection_id = connection_id
        self.gsi_status = gsi_status
        self.x_played = x_played
        self.x_won = x_won
        self.x_draw = x_draw
        self.o_played = o_played
        self.o_won = o_won
        self.o_draw = o_draw
        self.points = points

    def __repr__(self):
        return str(self.__dict__)

    @classmethod
    def from_item(cls, item):
        return cls(
            username = item["username"]["S"],
            connection_id = item["connection_id"]["S"],
            gsi_status = item["gsi_status"]["S"],
            x_played = int(item["x_played"]["N"]),
            x_won = int(item["x_won"]["N"]),
            x_draw = int(item["x_draw"]["N"]),
            o_played = int(item["o_played"]["N"]),
            o_won = int(item["o_won"]["N"]),
            o_draw = int(item["o_draw"]["N"]),
            points = int(item["points"]["N"]),
        )

    def to_item(self):
        return {
            "PK": {"S": f"user#{self.username}"},
            "SK": {"S": f"user#{self.username}"},
            "username": {"S": self.username},
            "connection_id": {"S": self.connection_id},
            "gsi_status": {"S": self.gsi_status},
            "x_played": {"N": str(self.x_played)},
            "x_won": {"N": str(self.x_won)},
            "x_draw": {"N": str(self.x_draw)},
            "o_played": {"N": str(self.o_played)},
            "o_won": {"N": str(self.o_won)},
            "o_draw": {"N": str(self.o_draw)},
            "points": {"N": str(self.points)},
        }

    @classmethod
    def get_user(cls, username):
        items = db_client.query_by_pk_and_sk(f"user#{username}", f"user#{username}")
        return cls.from_item(items[0])

    def get_finished_games(self):
        items = db_client.query_by_pk_and_sk_begins_with(f"user#{self.username}",
                                                         "game_finished")
        return [Game.from_item(item) for item in items]

    def get_playing_games(self):
        items = db_client.query_by_lsi(f"user#{self.username}", "game_playing")
        return [Game.from_item(item) for item in items]

    @classmethod
    def get_connected_users(cls):
        items = db_client.query_by_gsi("user_connected")
        return [cls.from_item(item) for item in items]

    def get_opponents(self):
        playing_games = self.get_playing_games()
        opponent_usernames = set()
        for playing_game in playing_games:
            opponent_usernames.add(playing_game.opponent)
        return [User.get_user(opponent_username) for opponent_username in opponent_usernames]

    def create_user(self):
        db_client.put_item(self.to_item())

    def connect(self):
        db_client.connect(self.username, self.connection_id)

    def disconnect(self):
        db_client.disconnect(self.username)
