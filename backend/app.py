from flask import Flask , jsonify , request

from flask_cors import CORS

app = Flask(__name__)
CORS(app)


todo_id = 1
todo_data = []
done_id =[]
@app.route("/todo" , methods = ["GET"])
def get_data():
    return jsonify({
        "todo_data": todo_data,
        "done_id": done_id
        })

@app.route("/todo" , methods = ["POST"])
def add_todo():
    global todo_id
    
    if not request.is_json:
        return jsonify({"Error ": "Request in json "}) , 400
    
    data = request.get_json()
    task = data.get("task")
    # for i in  doneid:
    #     print(i)
    
    new_todo = {
        "id" : todo_id,
        "task" : task 
    }
    
    todo_data.append(new_todo)
    todo_id += 1;
    
    return jsonify({
        "message" : "Data get"
    })
    
@app.route("/todo/<int:id>" , methods=["DELETE"])
def delete_todo(id):
    global todo_data
    
    todo_data = [t for t in todo_data if t["id"] != id]
    
    if id in done_id:
        done_id.remove(id)
        
    
    return jsonify({
        "message " : "Data deleted"
    })
    
if __name__ == "__main__":
    app.run(debug=True)