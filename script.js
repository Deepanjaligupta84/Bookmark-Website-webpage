let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

const siteName = document.getElementById("siteName");
const siteURL = document.getElementById("siteURL");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const bookmarkList = document.getElementById("bookmarkList");
const search = document.getElementById("search");

function saveData(){

    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );

}

function displayBookmarks(list = bookmarks){

    bookmarkList.innerHTML="";

    list.forEach((bookmark,index)=>{

        bookmarkList.innerHTML+=`

        <div class="card">

        <div>

        <h2>${bookmark.name}</h2>

        <p>${bookmark.url}</p>

        <small>${bookmark.category}</small>

        </div>

        <div class="actions">

        <button onclick="window.open('${bookmark.url}','_blank')">

        Open

        </button>

        <button onclick="deleteBookmark(${index})">

        Delete

        </button>

        </div>

        </div>

        `;

    });

}

addBtn.addEventListener("click",()=>{

    if(siteName.value=="" || siteURL.value==""){

        alert("Fill all fields");

        return;

    }

    bookmarks.push({

        name:siteName.value,

        url:siteURL.value,

        category:category.value

    });

    saveData();

    displayBookmarks();

    siteName.value="";
    siteURL.value="";

});

function deleteBookmark(index){

    bookmarks.splice(index,1);

    saveData();

    displayBookmarks();

}

search.addEventListener("keyup",()=>{

    const keyword = search.value.toLowerCase();

    const result = bookmarks.filter(bookmark=>

        bookmark.name.toLowerCase().includes(keyword)

    );

    displayBookmarks(result);

});

displayBookmarks();

