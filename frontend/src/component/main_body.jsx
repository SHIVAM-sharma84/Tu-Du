import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Check, ClipboardPenLine, Pencil } from 'lucide-react';
const Main_body = () => {
    const [task, setTask] = useState("")
    const [data, setData] = useState([])
    // const [check, setCheck] = useState(false);
    const [id, setId] = useState([]);
    const [no, setNo] = useState([]);
    const [doneid, setDoneId] = useState([]);

    console.log(doneid);
    const API_URL = "http://localhost:5000/todo"
    const togettodo = async () => {
        const responce = await axios(API_URL);
        setData(responce.data.todo_data);
        setDoneId(responce.data.done_id);
    }

    const addtodo = async () => {
        if (!task.trim()) return;
        await axios.post(API_URL, { task });
        setTask("");
        togettodo();
    }

    const delettitle = async (e) => {
        await axios.delete(`${API_URL}/${e}`);
        togettodo();
    }
    useEffect(() => {
        togettodo();
    }, []);

    return (
        <div className='p-5 relative flex flex-col justify-between gap-y-8 '>


            <div className="max-w-svw rounded-4xl py-5 flex items-center justify-evenly border-b-2 animate-border-cycle rotate-in">
                <div className="bg-linear-to-bl from-cyan-950 via-green-800/40 to-cyan-800 p-4 rounded-xl inline-block text-white ">
                    <ClipboardPenLine size={50} strokeWidth={2.5} />
                </div>
                <div className="flex gap-x-5 font-bold font-mono text-6xl">
                    <h1 className=' text-white text-center  '>
                        Tu-du app </h1>
                    <h1 className='bg-linear-to-l from-cyan-300 via-cyan-500 to-green-500 bg-clip-text text-transparent'>(React + flask)</h1>

                </div>
            </div>
            {/* <div className="flex flex-wrap items-center justify-center w-3xl hover:w-4xl transition-all transform-3d max-w-full h-1 bg-gray-200 mx-auto"></div> */}
            <div className="fixed inset-0 m-auto -z-10 pointer-events-none w-80 h-80 max-w-full rotate-45 rounded-full bg-linear-to-r from-green-300 via-cyan-900 to-cyan-800 blur-3xl" />
            <div className="flex item-center  justify-center">
                {/* Outer wrapper creates the gradient border */}
                <div className="w-[65%] bg-transparent p-1 rounded-2xl border-cyan-300  border-2">
                    <form

                        onSubmit={(e) => {
                            e.preventDefault();
                            addtodo();
                        }}
                        className="flex  items-center w-full justify-between rounded-xl overflow-hidden"
                    >
                        <div className="w-full flex items-center px-4">
                            <Pencil size={28} strokeWidth={2.5} className="shrink-0 text-white" />
                            <input
                                className="flex-1 min-w-0 text-xl text-white placeholder:text-green-200/70 bg-transparent outline-hidden px-4 py-4"
                                type="text"
                                placeholder="Write title"
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="shrink-0 text-xl font-medium text-white bg-linear-to-r from-teal-400 via-emerald-400 to-emerald-500 cursor-pointer active:scale-75 transition-transform px-8 py-4 rounded-xl border-2 border-cyan-300"
                        >
                            Add
                        </button>
                    </form>
                </div>
                </div>



            <div className="p-5 mt-12 overflow-x-auto rounded-xl border border-cyan-500/30 bg-slate-900/70 shadow-xl shadow-cyan-950/30  bottom-0 inset-x-0">

                <div className="p-5 mt-12 overflow-x-auto rounded-xl border border-cyan-500/30 bg-slate-900/70 shadow-xl shadow-cyan-950/30">
                    <table className="w-full table-fixed text-center text-white border-collapse">
                        <thead className="bg-slate-800/90 text-cyan-400">
                            <tr className="text-2xl">
                                <th className="w-[15%] px-6 py-4">S.no</th>
                                <th className="w-[40%] px-6 py-4">Title</th>
                                <th className="w-[25%] px-6 py-4">Status</th>
                                <th className="w-[20%] px-6 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data?.map((item, index) => (
                                <tr
                                    key={item.id}
                                    className="border-t border-slate-700 hover:bg-slate-800/70 transition-colors"
                                >
                                    <td className="px-6 py-4 font-medium">
                                        {index + 1}
                                    </td>

                                    <td
                                        className={`px-6 py-4 font-medium break-words ${doneid.includes(item.id) ? "line-through text-slate-400" : ""
                                            }`}
                                    >
                                        {item.task}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="flex items-center justify-center gap-3">
                                            <input
                                                type="checkbox"
                                                checked={doneid.includes(item.id)}
                                                onChange={() => {
                                                    setDoneId((prev) =>
                                                        prev.includes(item.id)
                                                            ? prev.filter((id) => id !== item.id)
                                                            : [...prev, item.id]
                                                    );
                                                }}
                                                className="w-5 h-5 accent-green-500 cursor-pointer"
                                            />

                                            <span
                                                className={`transition-all ${doneid.includes(item.id)
                                                        ? "text-green-400"
                                                        : "text-yellow-400"
                                                    }`}
                                            >
                                                {doneid.includes(item.id) ? "Completed" : "Pending"}
                                            </span>
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <button
                                            className="px-4 py-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                                            onClick={() => delettitle(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


            </div>


        </div>
    )
}

export default Main_body


