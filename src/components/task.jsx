import { useState } from "react";
import { TaskData } from "./taskData";

export function Task() {
    let [task, setTask] = useState({ title: "", priority: "", status: false });
    let [status, setStatus] = useState(false);
    let [datapush, setdatapush] = useState(true);
    let [filterdata, setfilterdata] = useState([]);
    let [searchValue, setSearchValue] = useState("");

    function handleChange(e) {
        let { name, value } = e.target;
        setTask({ ...task, [name]: value });
    }

    function handlesubmit(e) {
        e.preventDefault();
        if (!task.title || !task.priority) return alert("Please Fill Task & Priority");
        TaskData.push(task);
        console.log(TaskData);
        setTask({ title: "", priority: "", status: false });
        setdatapush(!datapush);
        setSearchValue("");
        setfilterdata([]);
    }

    function changeState(idx) {
        let task1 = TaskData.find((v, i) => i == idx);
        task1.status = true;
        setStatus(!status);
        console.log(task1);
    }

    function deleteData(idx) {
        TaskData.splice(idx, 1);
        setdatapush(!datapush);
    }

    function filtereddata(value) {
        setSearchValue(value);
        let data = TaskData.filter((v) => v.title.toLowerCase().includes(value.toLowerCase()));
        setfilterdata([...data]);

    }

    return (
        <>
            <div style={{ fontFamily: "Inter, Arial, sans-serif", padding: "30px 0", backgroundColor: "#f4f6f8", minHeight: "100vh" }}>

                <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "25px", fontSize: "36px", letterSpacing: "1px" }}>
                    This is Task War
                </h1>

                <div style={{ textAlign: "center", marginBottom: "25px" }}>
                    <input
                        type="text"
                        placeholder="Search Task"
                        onChange={(e) => filtereddata(e.target.value)}
                        style={{
                            width: "280px",
                            padding: "10px 14px",
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            fontSize: "16px",
                            outline: "none",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        }}
                    />
                </div>

                <form
                    onSubmit={handlesubmit}
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "30px",
                        flexWrap: "wrap",
                    }}
                >
                    <input
                        type="text"
                        name="title"
                        id="title"
                        placeholder="Add Your Task"
                        onChange={handleChange}
                        value={task.title}
                        style={{
                            padding: "10px 12px",
                            borderRadius: "10px",
                            border: "1px solid #ccc",
                            fontSize: "16px",
                            width: "220px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        }}
                    />
                    <select
                        name="priority"
                        id="priority"
                        value={task.priority}
                        onChange={handleChange}
                        style={{
                            padding: "10px 12px",
                            borderRadius: "10px",
                            border: "1px solid #ccc",
                            fontSize: "16px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        }}
                    >
                        <option value="">--Select Priority--</option>
                        <option value="High">High</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                    </select>

                    <input
                        type="submit"
                        value="Submit"
                        style={{
                            padding: "10px 20px",
                            backgroundColor: "#27ae60",
                            color: "white",
                            border: "none",
                            borderRadius: "10px",
                            fontSize: "16px",
                            cursor: "pointer",
                            transition: "0.3s",
                        }}
                        onMouseOver={(e) => (e.target.style.backgroundColor = "#2ecc71")}
                        onMouseOut={(e) => (e.target.style.backgroundColor = "#27ae60")}
                    />
                </form>

                <div style={{ width: "70%", margin: "0 auto" }}>
                    {searchValue && filterdata.length === 0 ? (
                        <div style={{ textAlign: "center", fontSize: "20px", color: "#888" }}>
                            No Data Found
                        </div>
                    ) : (

                        (filterdata.length > 0 ? filterdata : TaskData).map((v, i) => (
                            <div
                                key={i}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    backgroundColor: "#fff",
                                    padding: "15px 22px",
                                    marginBottom: "12px",
                                    borderRadius: "12px",
                                    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                                }}
                            >
                                <div style={{ fontSize: "22px", color: "#2c3e50", fontWeight: "500" }}>{v.title}</div>
                                <div
                                    style={{
                                        fontSize: "20px",
                                        color:
                                            v.priority === "High"
                                                ? "#e74c3c"
                                                : v.priority === "Medium"
                                                    ? "#f39c12"
                                                    : "#27ae60",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {v.priority}
                                </div>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <button
                                        style={{
                                            backgroundColor: v.status ? "#27ae60" : "#f39c12",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "8px",
                                            padding: "8px 14px",
                                            fontSize: "15px",
                                            cursor: "pointer",
                                        }}
                                        onClick={() => changeState(i)}
                                    >
                                        {v.status ? "Completed" : "Pending"}
                                    </button>
                                    <button
                                        style={{
                                            backgroundColor: "#e74c3c",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "8px",
                                            padding: "8px 14px",
                                            fontSize: "15px",
                                            cursor: "pointer",
                                        }}
                                        onClick={() => deleteData(i)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
