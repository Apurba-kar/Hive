function CreateTeamspace({ setIsModalOpen }) {
  console.log(setIsModalOpen);

  return (
    <form className="w-md p-4 py-6 z-50 bg-[#333] rounded-2xl text-[#ff8412] border border-[#ff8412] ">
      <h1 className="text-xl">Enter the name of Team Space :</h1>
      <input
        type="text"
        name=""
        id=""
        className="w-full p-2 bg-[#4a4a4a] rounded-md outline-none mt-2 placeholder:text-white/40 text-white"
        placeholder="Team Space Name"
        required={true}
      />
      <div className="flex justify-end mt-2 gap-2">
        <div
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="text-white cursor-pointer bg-[#4a4a4a] rounded-md px-5 py-1 hover:bg-[#555] transition-all duration-200 ease-in-out"
        >
          Cancel
        </div>
        <button
          type="submit"
          className="px-5 py-1 cursor-pointer opacity-70 hover:opacity-100 rounded-md bg-[#ff8412] text-white shadow-md hover:bg-[#ff8c1a] transition-all duration-200 ease-in-out"
        >
          Create
        </button>
      </div>
    </form>
  );
}

export default CreateTeamspace;
