import boto3

dynamodb_client = boto3.client("dynamodb")

table_name = "tictactoe_db"

username1 = "james"
username2 = "george"
game_id_1 = "aaaaaaaaa"
game_id_2 = "bbbbbbbbb"
game_id_3 = "ccccccccc"

transaction_items = [
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username1}"},
                "SK": {"S": f"user#{username1}"},
                "username": {"S": f"user#{username1}"},
                "connection_id": {"S": ""},
                "gsi_status": {"S": "user_disconnected"},
                "x_played": {"N": str(0)},
                "x_won": {"N": str(0)},
                "x_draw": {"N": str(0)},
                "o_played": {"N": str(0)},
                "o_won": {"N": str(0)},
                "o_draw": {"N": str(0)},
                "points": {"N": str(0)},
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username2}"},
                "SK": {"S": f"user#{username2}"},
                "username": {"S": f"user#{username2}"},
                "connection_id": {"S": ""},
                "gsi_status": {"S": "user_disconnected"},
                "x_played": {"N": str(0)},
                "x_won": {"N": str(0)},
                "x_draw": {"N": str(0)},
                "o_played": {"N": str(0)},
                "o_won": {"N": str(0)},
                "o_draw": {"N": str(0)},
                "points": {"N": str(0)},
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username1}"},
                "SK": {"S": f"user#{game_id_1}"},
                "username": {"S": f"user#{username1}"},
                "game_id": {"S": game_id_1},
                "gsi_status": {"S": "game_open"},
                "opponent": {"S": ""},
                "game_creator": {"S": username1},
                "game_state": {"S": "_________"},
                "x_player": {"S": ""},
                "o_player": {"S": ""},
                "game_history": {"S": ""},
                "next_move_before": {"N": str(0)},
                "points": {"N": "0"},  # just because GSI won't work without this
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username1}"},
                "SK": {"S": f"user#{game_id_2}"},
                "username": {"S": f"user#{username1}"},
                "game_id": {"S": game_id_1},
                "gsi_status": {"S": "game_playing"},
                "opponent": {"S": username2},
                "game_creator": {"S": username1},
                "game_state": {"S": "_________"},
                "x_player": {"S": username1},
                "o_player": {"S": username2},
                "game_history": {"S": ""},
                "next_move_before": {"N": str(0)},
                "points": {"N": "0"},  # just because GSI won't work without this
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username2}"},
                "SK": {"S": f"user#{game_id_2}"},
                "username": {"S": f"user#{username2}"},
                "game_id": {"S": game_id_2},
                "gsi_status": {"S": "game_playing"},
                "opponent": {"S": username1},
                "game_creator": {"S": username1},
                "game_state": {"S": "_________"},
                "x_player": {"S": username1},
                "o_player": {"S": username2},
                "game_history": {"S": ""},
                "next_move_before": {"N": str(0)},
                "points": {"N": "0"},  # just because GSI won't work without this
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username1}"},
                "SK": {"S": f"game_finished#{game_id_3}"},
                "username": {"S": username1},
                "game_id": {"S": game_id_3},
                "gsi_status": {"S": "game_finished"},
                "opponent": {"S": username2},
                "game_creator": {"S": username1},
                "game_state": {"S": "_________"},
                "x_player": {"S": username1},
                "o_player": {"S": username2},
                "game_history": {"S": ""},
                "next_move_before": {"N": str(0)},
                "points": {"N": "0"},  # just because GSI won't work without this
            }
        }
    },
    {
        "Put": {
            "TableName": table_name,
            "Item": {
                "PK": {"S": f"user#{username2}"},
                "SK": {"S": f"game_finished#{game_id_3}"},
                "username": {"S": username2},
                "game_id": {"S": game_id_3},
                "gsi_status": {"S": "game_finished"},
                "opponent": {"S": username1},
                "game_creator": {"S": username1},
                "game_state": {"S": "_________"},
                "x_player": {"S": username1},
                "o_player": {"S": username2},
                "game_history": {"S": ""},
                "next_move_before": {"N": str(0)},
                "points": {"N": "0"},  # just because GSI won't work without this
            }
        }
    }
]

dynamodb_client.transact_write_items(TransactItems=transaction_items)
