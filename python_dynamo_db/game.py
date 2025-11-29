from client import db_client
import uuid


class Game:
    def __init__(self, username, game_id=None, game_creator=None, game_history="",
                 game_state="_________", gsi_status="game_open", opponent="",
                 x_player="", o_player="", next_move_before=0):
        self.username = username

        if game_id is None:
            game_id = str(uuid.uuid1())
        self.game_id = game_id

        if game_creator is None:
            game_creator = username
        self.game_creator = game_creator

        self.game_history = game_history
        self.game_state = game_state
        self.gsi_status = gsi_status
        self.opponent = opponent
        self.x_player = x_player
        self.o_player = o_player
        self.next_move_before = next_move_before

    def __repr__(self):
        return str(self.__dict__)

    @classmethod
    def from_item(cls, item):
        return cls(
            username = item["username"]["S"],
            game_id = item["game_id"]["S"],
            game_creator = item["game_creator"]["S"],
            game_history = item["game_history"]["S"],
            game_state = item["game_state"]["S"],
            gsi_status = item["gsi_status"]["S"],
            opponent = item["opponent"]["S"],
            x_player = item["x_player"]["S"],
            o_player = item["o_player"]["S"],
            next_move_before = item["next_move_before"]["N"],
        )

    def to_item(self):
        if self.gsi_status == "game_finished":
            SK = f"game_finished#{self.game_id}"
        else:
            SK = f"game#{self.game_id}"

        return {
            "PK": {"S": f"user#{self.username}"},
            "SK": {"S": SK},
            "username": {"S": self.username},
            "game_id": {"S": self.game_id},
            "gsi_status": {"S": self.gsi_status},
            "opponent": {"S": self.opponent},
            "game_creator": {"S": self.game_creator},
            "game_state": {"S": self.game_state},
            "x_player": {"S": self.x_player},
            "o_player": {"S": self.o_player},
            "game_history": {"S": self.game_history},
            "next_move_before": {"N": str(self.next_move_before)},
            "points": {"N": "0"},
        }

    @classmethod
    def get_game(cls, username, game_id):
        items = db_client.query_by_pk_and_sk(f"user#{username}", f"user#{game_id}")
        return cls.from_item(items[0])

    @classmethod
    def get_open_games(cls):
        items = db_client.query_by_gsi("game_open")
        return [cls.from_item(item) for item in items]

    def create_game(self):
        db_client.put_item(self.to_item())
