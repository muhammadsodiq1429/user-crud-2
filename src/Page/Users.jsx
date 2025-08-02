import React, { useState } from "react";
import { useGetValues } from "../hooks/useGetValues";
import { api } from "../api";
import { useFetch } from "../hooks/useFetch";
import maleImg from "../assets/male.png";
import femaleImg from "../assets/female.png";

const initialState = {
  fname: "",
  lname: "",
  age: "",
  gender: "",
};

const Users = () => {
  const { formData, handleChange, setFormData } = useGetValues(initialState);
  const { data: users } = useFetch("users");
  const [updatingUser, setUpdatingUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("users", formData);
  };

  const handleCancel = (e) => {
    e.preventDefault();
    setFormData(initialState);
  };

  const handleDelete = (e, id) => {
    e.preventDefault();

    api.delete("");
  };

  return (
    <div className="container">
      <form
        action=""
        onSubmit={(e) => handleSubmit(e)}
        className="flex flex-col border text-white w-[400px] gap-4 p-4 mx-auto mt-20 bg-green-500 rounded-4xl"
      >
        <input
          type="text"
          placeholder="First name"
          name="fname"
          value={formData.fname}
          onChange={handleChange}
          required
          className="border bg-white text-black placeholder:text-gray-500 py-2 px-3 rounded-4xl"
        />
        <input
          type="text"
          placeholder="Last name"
          name="lname"
          value={formData.lname}
          onChange={handleChange}
          required
          className="border bg-white text-black placeholder:text-gray-500 py-2 px-3 rounded-4xl"
        />
        <input
          type="number"
          placeholder="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          className="border bg-white text-black placeholder:text-gray-500 py-2 px-3 rounded-4xl"
        />
        <select
          name="gender"
          id=""
          value={formData.gender}
          onChange={handleChange}
          required
          className="border bg-white text-black placeholder:text-gray-500 py-2 px-3 rounded-4xl"
        >
          <option value="" hidden>
            Select gender
          </option>
          <option value="male">male</option>
          <option value="female">female</option>
        </select>

        <div className="grid grid-cols-2 gap-2">
          <button
            className="border bg-white text-black py-2 px-3 rounded-4xl"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button className="border bg-white text-black py-2 px-3 rounded-4xl">
            Submit
          </button>
        </div>
      </form>

      <div className="grid grid-cols-4 mt-20 gap-4 ">
        {users?.map((user) => (
          <div
            key={user.id}
            className="border border-[green] rounded-3xl overflow-hidden flex flex-col justify-center items-center p-[30px]"
          >
            <div>
              <img
                src={user.gender == "male" ? maleImg : femaleImg}
                alt=""
                className="object-contain rounded-3xl"
              />
            </div>
            <div className="p-4 flex justify-between text-[20px] w-full">
              <span className="font-bold">
                {user.fname} {user.lname}
              </span>
              <span>{user.age}</span>
            </div>
            <div className="p-4 flex justify-between text-[20px] w-full">
              <button className="text-red-500 cursor-pointer">Delete</button>
              <button className="text-blue-500 cursor-pointer">Update</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
