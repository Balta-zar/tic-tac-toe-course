import json
import boto3

endpoint_url = "https://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production"
api_gateway_client = boto3.client("apigatewaymanagementapi", endpoint_url=endpoint_url)

connection_ids = set()

def post_to_client(conn_id, data):
    try:
        api_gateway_client.post_to_connection(ConnectionId=conn_id, Data=json.dumps(data))
    except Exception as e:
        print(e)

def post_to_all_clients(data):
    for conn_id in connection_ids:
        post_to_client(conn_id, data)

def lambda_handler(event, context):
    route_key = event["requestContext"]["routeKey"]
    connection_id = event["requestContext"]["connectionId"]

    if route_key == "$connect":
        connection_ids.add(connection_id)
    elif route_key == "$disconnect":
        connection_ids.discard(connection_id)
    elif route_key == "game_click":
        body = json.loads(event["body"])
        move = body["move"]
        post_to_all_clients({"move": move})

    return {
        'statusCode': 200,
        'body': json.dumps('Hello from Lambda!')
    }
