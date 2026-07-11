const title = document.getElementById("title");
const password = document.getElementById("password");

const addBtn = document.getElementById("addBtn");
const editbtn = document.getElementsByClassName("editbtn");
const deletebtn = document.getElementsByClassName("deletebtn");

let total_password = document.getElementById("total_password");

const tbody = document.querySelector("tbody");

// const baseUrl = "https://passwordk.free.beeceptor.com"
const baseUrl = "https://crudcrud.com/api/22e2d3d40bf34064bfecafc7f36479c1";
// const baseUrl = "https://crudcrud.com/api/5a61f3cca6954631badf769210aa25f8";
// const baseUrl = "https://crudcrud.com/api/2d595f30b7e349f79f1a585a3d08d422";
// const flag = false;
let editPId = ""

const node = (obj) => {
  tbody.innerHTML = "";
  obj.forEach((item) => {
    const rowHTML = `
        <tr class="hover:bg-white/5 transition-colors duration-200">
        <td class="px-4 py-3 font-medium text-sky-300">${item._id}</td>
        <td class="px-4 py-3 font-semibold">${item.title}</td>
        <td class="px-4 py-3 text-white/80">${item.password}</td>
        <td class="px-4 py-3 text-center">
        <button id="editbtn" pId="${item._id}" class="editbtn px-2.5 py-1 text-xs font-medium rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all cursor-pointer">
        Edit
        </button>
        <button id="deletebtn" pId="${item._id}" class="deletebtn px-2.5 py-1 text-xs font-medium rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500 hover:text-white transition-all ml-2 cursor-pointer">
        Delete
        </button>
        </td>
        </tr>
`;

    tbody.insertAdjacentHTML("beforeend", rowHTML);
  });
};

// create
addBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  let newPassword = {
    title: title.value,
    password: password.value,
  };

  // try {

  // } catch (error) {
  //     console.log("Error while try to create password",error)
  // }

  try {
    // if(!newPassword) return throw new Error()
    if(editPId){
        await axios.put(`${baseUrl}/passwordK/${editPId}`, newPassword);
      console.log("Update successful");
      editPId = "";
        addBtn.innerText = "Add";

        alert("create successfully")
    } else {
        await axios.post(`${baseUrl}/passwordK`, newPassword);
        alert("create successfully")
    }
    title.value= "",
    password.value= "",
    getAllData()
  } catch (error) {
    console.log("Error while try to create password", error);
  }
});

//get
const getAllData = async (e) => {
    // e.preventDefault()
  try {
    let res = await axios.get(`${baseUrl}/passwordK`);
    node(res.data);
    total_password.innerText = res.data.length;
    // console.log(res.data);
    return res.data;
  } catch (error) {
    console.log("Error while try to get All password", error);
  }
};

//delete
tbody.addEventListener('click', async(e) => {
    e.preventDefault()
    const deletebtn = e.target.classList.contains('deletebtn')

    // console.log("hello",e.target.classList)
    if(deletebtn){
        const pId = e.target.getAttribute("pId");
        // console.log("pId",pId)
        const selectRow = e.target.closest("tr");

        try {
            await axios.delete(`${baseUrl}/passwordK/${pId}`)
            selectRow.remove()
        } catch (error) {
            console.log("Error while delete student",error)
        }
    }


})

//edit
tbody.addEventListener('click',async(e) => {
    e.preventDefault();

    const editbtn = e.target.classList.contains("editbtn")
    if(editbtn){
        const pId = e.target.getAttribute('pId');
        const selectRow = e.target.closest("tr")

         try {
          const res =   await axios.get(`${baseUrl}/passwordK/${pId}`);
          //   console.log(res.data)
          
          // put current details
          
        //   const res2 =   await axios.put(`${baseUrl}/passwordK/${pId}`,{title:res.data.title,password:res.data.password});
          
          title.value = res.data.title
          password.value = res.data.password
          editPId = pId
          addBtn.innerText = "Update";

        //   console.log("Update successful:", res2.data);

        } catch (error) {
            console.log("Error while try to edit password",error)
        }
    }
})


getAllData();
