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

db_client = DBWrapper("tictactoe_db")
