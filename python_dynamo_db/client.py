import boto3

class DBWrapper:
    def __init__(self, table_name):
        self.dynamo_db_client = boto3.client("dynamodb")
        self.table_name = table_name

    def query_by_pk_and_sk(self, pk_value, sk_value):
        return self.dynamo_db_client.query(
            TableName=self.table_name,
            KeyConditionExpression='PK = :pk_key AND SK = :sk_key',
            ExpressionAttributeValues = {
                ":pk_key": {"S": pk_value},
                ":sk_key": {"S": sk_value},
            }
        )["Items"]

    def query_by_pk_and_sk_begins_with(self, pk_value, sk_begins_with):
        return self.dynamo_db_client.query(
            TableName=self.table_name,
            KeyConditionExpression='PK = :pk_key AND begins_with (SK, :sk_key)',
            ExpressionAttributeValues = {
                ":pk_key": {"S": pk_value},
                ":sk_key": {"S": sk_begins_with},
            },
            ScanIndexForward=False
        )["Items"]

    def query_by_lsi(self, pk_value, lsi_value):
        return self.dynamo_db_client.query(
            TableName=self.table_name,
            IndexName="LSI_status",
            KeyConditionExpression='PK = :pk_key AND gsi_status = :gsi_status',
            ExpressionAttributeValues = {
                ":pk_key": {"S": pk_value},
                ":gsi_status": {"S": lsi_value},
            }
        )["Items"]

    def query_by_gsi(self, gsi_value):
        return self.dynamo_db_client.query(
            TableName=self.table_name,
            IndexName="GSI_status",
            KeyConditionExpression='gsi_status = :gsi_status',
            ExpressionAttributeValues = {
                ":gsi_status": {"S": gsi_value}
            },
            ScanIndexForward=False
        )["Items"]

    def put_item(self, item):
        return self.dynamo_db_client.put_item(TableName=self.table_name, Item=item)

    def connect(self, username, connection_id):
        return self.dynamo_db_client.update_item(
            TableName=self.table_name,
            Key={
                "PK": {"S": f"user#{username}"},
                "SK": {"S": f"user#{username}"}
            },
            UpdateExpression = "set connection_id = :connection_id, gsi_status =:gsi_status",
            ExpressionAttributeValues = {
                ":connection_id": {"S": connection_id},
                ":gsi_status": {"S": "user_connected"},
            }
        )

    def disconnect(self, username):
        return self.dynamo_db_client.update_item(
            TableName=self.table_name,
            Key={
                "PK": {"S": f"user#{username}"},
                "SK": {"S": f"user#{username}"}
            },
            UpdateExpression = "set gsi_status =:gsi_status",
            ExpressionAttributeValues = {
                ":gsi_status": {"S": "user_disconnected"}
            }
        )

    def transact_write(self, put_items=None, delete_items=None):
        transaction_items = []

        if put_items is not None:
            for item in put_items:
                item = {
                    "Put": {
                        "TableName": self.table_name,
                        "Item": item
                    }
                }
                transaction_items.append(item)

        if delete_items is not None:
            for item in delete_items:
                item = {
                    "Delete": {
                        "TableName": self.table_name,
                        "Key": item
                    }
                }
                transaction_items.append(item)

        self.dynamo_db_client.transact_write_items(TransactItems=transaction_items)

db_client = DBWrapper("tictactoe_db")
