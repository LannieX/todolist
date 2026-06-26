import React, { useState, useEffect } from "react";
import DialogConfirmDelete from "./components/DialogConfirmDelete";
import Modal from "@mui/material/Modal";

const TodolistPage = () => {
  const [onAction, setOnAction] = React.useState(null);
  const [idOnAction, setIdOnAction] = React.useState(null);
  const [name, setName] = React.useState("");
  const [age, setAge] = React.useState("");
  const [nickname, setNickname] = React.useState("");

  const [formData, setFormData] = React.useState(() => {
    const data = localStorage.getItem("todoList");
    return data ? JSON.parse(data) : [];
  });

  const clearFormData = () => {
    setName("");
    setAge("");
    setNickname("");
  };

  const handleEdit = (id) => {
    if (onAction === "edit" && idOnAction === id) {
      const newFormData = formData.map((item) =>
        item.id === id
          ? {
              ...item,
              name,
              age,
              nickname,
            }
          : item,
      );

      setFormData(newFormData);
      setOnAction(null);
      clearFormData();
    } else {
      setIdOnAction(id);
      setOnAction("edit");
    }
  };

  const handleCancelOrDelete = (id) => {
    if (onAction === "edit") {
      setOnAction(null);
      setIdOnAction(null);
      clearFormData();
    } else {
      setIdOnAction(id);
      setOnAction("delete");
    }
  };

  const handleDelete = () => {
    setFormData(formData.filter((item) => item.id !== idOnAction));
    setOnAction(null);
    setIdOnAction(null);
  };

  const addNewData = () => {
    const nextId =
      formData.length > 0
        ? Math.max(...formData.map((item) => item.id)) + 1
        : 1;
    const newData = {
      id: nextId,
      name: name,
      age: age,
      nickname: nickname,
    };
    setFormData([...formData, newData]);
    clearFormData();
    setOnAction(null);
  };

  useEffect(() => {
    console.log("save", formData);
    localStorage.setItem("todoList", JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    if (onAction === "edit") {
      const item = formData.find((item) => item.id === idOnAction);

      if (item) {
        setName(item.name);
        setAge(item.age);
        setNickname(item.nickname);
      }
    }
  }, [onAction, idOnAction, formData]);

  return (
    <div className="w-full flex flex-col font-kanit items-center bg-gray-100 min-h-screen">
      <p className=" m-7 text-4xl text-[#A16AD1] font-bold">TodoList</p>
      <div className="w-[70%] max-h-[65vh] overflow-y-auto border rounded-lg">
        <table className="w-full">
          <tr className="bg-[#A16AD1] text-white gap-5">
            <th className="border border-gray-300 p-2 rounded-tl-lg w-[29%]">
              Name
            </th>
            <th className="border border-gray-300 p-2 w-[29%]">Age</th>
            <th className="border border-gray-300 p-2 w-[29%]">NickName</th>
            <th className="border border-gray-300 p-2 rounded-tr-lg">
              Actions
            </th>
          </tr>
          <>
            {formData.length === 0 ? (
              <tr>
                <td
                  className="border border-gray-300 py-7 text-center text-gray-400"
                  colSpan="4"
                >
                  No data available
                </td>
              </tr>
            ) : (
              formData.map((items, index) => (
                <tr key={items.id}>
                  <td className="border border-gray-300 p-2">
                    {onAction === "edit" && idOnAction === items.id ? (
                      <input
                        type="text"
                        className="border border-gray-300 p-2 w-full h-[30px] rounded-lg"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    ) : (
                      items.name
                    )}
                  </td>
                  <td className="border border-gray-300 p-2">
                    {onAction === "edit" && idOnAction === items.id ? (
                      <input
                        type="number"
                        className="border border-gray-300 p-2 w-full h-[30px] rounded-lg"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                      />
                    ) : (
                      items.age
                    )}
                  </td>
                  <td className="border border-gray-300 p-2">
                    {onAction === "edit" && idOnAction === items.id ? (
                      <input
                        type="text"
                        className="border border-gray-300 p-2 w-full h-[30px] rounded-lg"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                      />
                    ) : (
                      items.nickname
                    )}
                  </td>
                  <td className="border border-gray-300 p-2 flex justify-center">
                    <button
                      disabled={onAction === "edit" && idOnAction !== items.id}
                      className={`${onAction === "edit" && idOnAction === items.id ? "bg-green-500" : "bg-blue-500"} text-white text-[14px] py-1 px-2 rounded disabled:opacity-50 disabled:cursor-not-allowed`}
                      onClick={() => handleEdit(items.id)}
                    >
                      Edit
                    </button>
                    <button
                      disabled={onAction === "edit" && idOnAction !== items.id}
                      className={` ${onAction === "edit" && idOnAction === items.id ? "bg-gray-100 text-gray-600 border border-gray-400" : "bg-red-500 text-white"}  text-[14px] py-1 px-2 rounded ml-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                      onClick={() => handleCancelOrDelete(items.id)}
                    >
                      {onAction === "edit" && idOnAction === items.id
                        ? "Cancel"
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </>
        </table>
      </div>
      {formData.length > 0 && (
        <div className="flex justify-center w-full mt-3 text-[13px] text-gray-500">
          total items: {formData.length}
        </div>
      )}
      <div className="w-[70%] mt-10 flex flex-col justify-start">
        {onAction === "add" && (
          <div className="flex flex-row gap-2 mb-4 w-full items-center">
            <input
              type="text"
              placeholder="Name"
              className="border border-gray-300 p-2 w-[29%] rounded-lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="number"
              placeholder="Age"
              className="border border-gray-300 p-2 w-[29%] rounded-lg"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            <input
              type="text"
              placeholder="NickName"
              className="border border-gray-300 p-2 w-[29%] rounded-lg"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            <div className="flex flex-row gap-2 w-[13%]">
              <button
                className="bg-green-500 text-white text-[14px] h-[32px] py-1 px-2 rounded"
                onClick={() => addNewData()}
              >
                Save
              </button>
              <button
                className="bg-white text-gray-500 text-[14px] h-[32px] py-1 px-2 rounded border border-gray-300"
                onClick={() => {
                  setOnAction(null);
                  clearFormData();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        <button
          className="bg-green-500 text-white text-[14px] py-1.5 px-4 rounded w-fit cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setOnAction("add")}
          disabled={onAction}
        >
          Add
        </button>
        {/* <p>{JSON.stringify(formData)}</p> */}
      </div>
      <DialogConfirmDelete
        open={onAction === "delete"}
        onConfirm={handleDelete}
        onCancel={() => setOnAction(null)}
      />
    </div>
  );
};

export default TodolistPage;
