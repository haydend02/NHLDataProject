import csv
import pymongo


filename = "skaters.csv"

myClient = pymongo.MongoClient("mongodb://localhost:27017/")
my_db = myClient["mydatabase"]
myCol = my_db["players"]

with open(filename, 'r') as csvfile:

    data_list = []
    shot_list = []

    csvreader = csv.DictReader(csvfile)

    for row in csvreader:
        data_list.append(row)
    
    for x in data_list:
        if x['situation'] == "all":
            shot_list.append(x)
            
    for i in shot_list:
         print(f"{i['name']} chances: {i['OnIce_F_highDangerShots']}, goals: {i['I_F_highDangerGoals']}")

x = myCol.insert_many(shot_list)