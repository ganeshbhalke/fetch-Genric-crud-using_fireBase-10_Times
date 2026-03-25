

// ==================================================1st Time==========================================================

const cl = console.log;

const postFrom = document.getElementById('postFrom');
const title = document.getElementById('title');
const content = document.getElementById('content');
const userId = document.getElementById('userId');
const addPostBtn = document.getElementById('addPostBtn');
const updatePostBtn = document.getElementById('updatePostBtn');
const PostContainer = document.getElementById('PostContainer');
const spinner = document.getElementById('spinner');

const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
const POST_URL = `${BASE_URL}/posts.json`;

let postArr = [];


function toggleSpinner(flag) {
    spinner.classList.toggle('d-none', !flag);
}


function snakBar(msg, icon = "success") {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 1500
    });
}


function CreatePostCard(arr) {
    let result = "";

    arr.reverse().forEach(post => {
        result += `
        <div class="col-md-4 mb-4" id="${post.id}">
            <div class="card mt-5 h-100">
                <div class="card-header">
                    <h3>${post.title}</h3>
                </div>
                <div class="card-body">
                    <p>${post.content}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
                    <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
                </div>
            </div>
        </div>`;
    });

    PostContainer.innerHTML = result; 
}


async function MakeApiCall(url, method, body = null) {
    try {
        toggleSpinner(true);

        let res = await fetch(url, {
            method: method,
            body: body ? JSON.stringify(body) : null,
            headers: {
                "Content-Type": "application/json"
            }
        });

        return await res.json();

    } catch (err) {
        snakBar("Something went wrong", "error");
    } finally {
        toggleSpinner(false);
    }
}


async function fetchPosts() {
    try {
        let data = await MakeApiCall(POST_URL, "GET");

        postArr = [];

        for (let key in data) {
            postArr.push({ ...data[key], id: key });
        }

        CreatePostCard(postArr);

    } catch (err) {
        snakBar(err, "error");
    }
}

fetchPosts();


async function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id;
    localStorage.setItem("EDIT_ID", EDIT_ID);

    let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

    let res = await MakeApiCall(url, "GET");

    title.value = res.title;
    content.value = res.content;
    userId.value = res.userId;

    addPostBtn.classList.add('d-none');
    updatePostBtn.classList.remove('d-none');
}


async function onUpdateBtn() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID');

    let UPDATEOBJ = {
        title: title.value,
        content: content.value,
        userId: userId.value
    };

    let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

    let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

    postFrom.reset();

    let col = document.getElementById(UPDATE_ID);
    col.querySelector('h3').innerText = res.title;
    col.querySelector('p').innerText = res.content;

    updatePostBtn.classList.add('d-none');
    addPostBtn.classList.remove('d-none');

    snakBar("Post Updated Successfully!");
}


async function onRemove(ele) {
    let REMOVE_ID = ele.closest('.col-md-4').id;

    let result = await Swal.fire({
        title: "Are you sure?",
        showCancelButton: true,
        confirmButtonText: "Remove"
    });

    if (result.isConfirmed) {
        let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

        await MakeApiCall(url, "DELETE");

        ele.closest('.col-md-4').remove();

        snakBar("Post Removed Successfully!");
    }
}


async function onSubEve(eve) {
    eve.preventDefault();

    let NewOBJ = {
        title: title.value,
        content: content.value,
        userId: userId.value
    };

    let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

    postFrom.reset();

    let col = document.createElement('div');
    col.className = "col-md-4";
    col.id = res.name;

    col.innerHTML = `
        <div class="card mt-5">
            <div class="card-header">
                <h3>${NewOBJ.title}</h3>
            </div>
            <div class="card-body">
                <p>${NewOBJ.content}</p>
            </div>
            <div class="card-footer d-flex justify-content-between">
                <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
                <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
            </div>
        </div>
    `;

    PostContainer.prepend(col);

    snakBar("Post Added Successfully!");
}


postFrom.addEventListener('submit', onSubEve);
updatePostBtn.addEventListener('click', onUpdateBtn);








// ==================================================2nd Time==========================================================

// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);





// ==================================================3rd Time==========================================================


// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);








// ==================================================4th Time==========================================================



// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);





// ==================================================5th Time==========================================================


// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);








// ==================================================6th Time==========================================================


// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);






// ==================================================7th Time==========================================================


// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);







// ==================================================8th Time==========================================================



// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);














// ==================================================9th Time==========================================================


// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);
















// ==================================================10th Time==========================================================

// const cl = console.log;

// const postFrom = document.getElementById('postFrom');
// const title = document.getElementById('title');
// const content = document.getElementById('content');
// const userId = document.getElementById('userId');
// const addPostBtn = document.getElementById('addPostBtn');
// const updatePostBtn = document.getElementById('updatePostBtn');
// const PostContainer = document.getElementById('PostContainer');
// const spinner = document.getElementById('spinner');

// const BASE_URL = "https://crud-genric-fetch-default-rtdb.firebaseio.com";
// const POST_URL = `${BASE_URL}/posts.json`;

// let postArr = [];


// function toggleSpinner(flag) {
//     spinner.classList.toggle('d-none', !flag);
// }


// function snakBar(msg, icon = "success") {
//     Swal.fire({
//         title: msg,
//         icon: icon,
//         timer: 1500
//     });
// }


// function CreatePostCard(arr) {
//     let result = "";

//     arr.reverse().forEach(post => {
//         result += `
//         <div class="col-md-4 mb-4" id="${post.id}">
//             <div class="card mt-5 h-100">
//                 <div class="card-header">
//                     <h3>${post.title}</h3>
//                 </div>
//                 <div class="card-body">
//                     <p>${post.content}</p>
//                 </div>
//                 <div class="card-footer d-flex justify-content-between">
//                     <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                     <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//                 </div>
//             </div>
//         </div>`;
//     });

//     PostContainer.innerHTML = result; 
// }


// async function MakeApiCall(url, method, body = null) {
//     try {
//         toggleSpinner(true);

//         let res = await fetch(url, {
//             method: method,
//             body: body ? JSON.stringify(body) : null,
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });

//         return await res.json();

//     } catch (err) {
//         snakBar("Something went wrong", "error");
//     } finally {
//         toggleSpinner(false);
//     }
// }


// async function fetchPosts() {
//     try {
//         let data = await MakeApiCall(POST_URL, "GET");

//         postArr = [];

//         for (let key in data) {
//             postArr.push({ ...data[key], id: key });
//         }

//         CreatePostCard(postArr);

//     } catch (err) {
//         snakBar(err, "error");
//     }
// }

// fetchPosts();


// async function onEdit(ele) {
//     let EDIT_ID = ele.closest('.col-md-4').id;
//     localStorage.setItem("EDIT_ID", EDIT_ID);

//     let url = `${BASE_URL}/posts/${EDIT_ID}.json`;

//     let res = await MakeApiCall(url, "GET");

//     title.value = res.title;
//     content.value = res.content;
//     userId.value = res.userId;

//     addPostBtn.classList.add('d-none');
//     updatePostBtn.classList.remove('d-none');
// }


// async function onUpdateBtn() {
//     let UPDATE_ID = localStorage.getItem('EDIT_ID');

//     let UPDATEOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let url = `${BASE_URL}/posts/${UPDATE_ID}.json`;

//     let res = await MakeApiCall(url, "PATCH", UPDATEOBJ);

//     postFrom.reset();

//     let col = document.getElementById(UPDATE_ID);
//     col.querySelector('h3').innerText = res.title;
//     col.querySelector('p').innerText = res.content;

//     updatePostBtn.classList.add('d-none');
//     addPostBtn.classList.remove('d-none');

//     snakBar("Post Updated Successfully!");
// }


// async function onRemove(ele) {
//     let REMOVE_ID = ele.closest('.col-md-4').id;

//     let result = await Swal.fire({
//         title: "Are you sure?",
//         showCancelButton: true,
//         confirmButtonText: "Remove"
//     });

//     if (result.isConfirmed) {
//         let url = `${BASE_URL}/posts/${REMOVE_ID}.json`;

//         await MakeApiCall(url, "DELETE");

//         ele.closest('.col-md-4').remove();

//         snakBar("Post Removed Successfully!");
//     }
// }


// async function onSubEve(eve) {
//     eve.preventDefault();

//     let NewOBJ = {
//         title: title.value,
//         content: content.value,
//         userId: userId.value
//     };

//     let res = await MakeApiCall(POST_URL, "POST", NewOBJ);

//     postFrom.reset();

//     let col = document.createElement('div');
//     col.className = "col-md-4";
//     col.id = res.name;

//     col.innerHTML = `
//         <div class="card mt-5">
//             <div class="card-header">
//                 <h3>${NewOBJ.title}</h3>
//             </div>
//             <div class="card-body">
//                 <p>${NewOBJ.content}</p>
//             </div>
//             <div class="card-footer d-flex justify-content-between">
//                 <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
//                 <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>
//             </div>
//         </div>
//     `;

//     PostContainer.prepend(col);

//     snakBar("Post Added Successfully!");
// }


// postFrom.addEventListener('submit', onSubEve);
// updatePostBtn.addEventListener('click', onUpdateBtn);