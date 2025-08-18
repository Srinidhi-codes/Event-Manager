"use client";

import { useEventStore } from "@/store/useEventStore";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { RxCross2 } from "react-icons/rx";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function EventsPage() {
  const { events, addEvent, deleteEvent } = useEventStore();
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto p-6 max-w-5xl">
      <h1 className="text-3xl font-bold mb-6 text-center">Event Manager</h1>

      {/* Search */}
      <div className="flex flex-col justify-center items-center mb-6">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-[30rem] md:w-[40rem] border rounded-full p-3"
        />
      </div>

      {/* Formik Form */}
      <Formik
        initialValues={{ name: "", date: "" }}
        validationSchema={Yup.object({
          name: Yup.string().required("Event name is required"),
          date: Yup.string().required("Date is required"),
        })}
        onSubmit={(values, { resetForm }) => {
          addEvent(values.name, values.date);
          resetForm();
        }}
      >
        {() => (
          <Form className="space-y-4 flex flex-col justify-center items-center">
            {/* Event Name */}
            <div className="w-full sm:w-[25rem] md:w-[30rem]">
              <Field
                name="name"
                type="text"
                placeholder="Event Name"
                className="w-full border-b outline-none p-2"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm pl-2"
              />
            </div>

            {/* Event Date */}
            <div className="w-full sm:w-[25rem] md:w-[30rem]">
              <Field
                name="date"
                type="date"
                className="w-full border-b outline-none p-2"
              />
              <ErrorMessage
                name="date"
                component="div"
                className="text-red-500 text-sm pl-2"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-[10rem] bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2 group transition-colors"
            >
              Add Event
              <IoIosArrowRoundForward className="text-2xl transform transition-transform duration-300 group-hover:translate-x-2" />
            </button>
          </Form>
        )}
      </Formik>

      {/* Events List */}
      <div className="w-full flex flex-col items-center">
        <ul className="mt-6 space-y-2 w-full sm:w-[25rem] md:w-[30rem] lg:w-[35rem] h-[25rem] p-2 overflow-y-auto border-2 rounded-lg">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <li
                key={event.id}
                className="flex justify-between items-center border shadow-sm px-3 py-2 rounded-lg"
              >
                <div className="p-2 w-full">
                  <h1 className="text-lg font-bold">{event.name}</h1>
                  <p className="text-xs text-gray-500">{event.date}</p>
                </div>
                <button
                  onClick={() => deleteEvent(event.id)}
                  className="hover:text-red-500 text-xl transition-all duration-300"
                >
                  <RxCross2 />
                </button>
              </li>
            ))
          ) : (
            <p className="text-center text-gray-500 mt-4">No events found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
