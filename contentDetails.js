console.clear();

// URL se product ID
let id = window.location.search.split('?')[1];
console.log("Product ID:", id);

// COOKIE badge
if (document.cookie.indexOf(',counter=') >= 0) {
    let counter = document.cookie.split(',')[1].split('=')[1];
    document.getElementById("badge").innerHTML = counter;
}

// MAIN FUNCTION
function dynamicContentDetails(ob) {
    let mainContainer = document.createElement('div');
    mainContainer.id = 'containerD';
    document.getElementById('containerProduct').appendChild(mainContainer);

    let imageSectionDiv = document.createElement('div');
    imageSectionDiv.id = 'imageSection';

    let imgTag = document.createElement('img');
    imgTag.id = 'imgDetails';
    imgTag.src = ob.preview || ob.image;   // new + old compatibility
    imageSectionDiv.appendChild(imgTag);

    let productDetailsDiv = document.createElement('div');
    productDetailsDiv.id = 'productDetails';

    let h1 = document.createElement('h1');
    h1.innerText = ob.name || ob.title;

    let h4 = document.createElement('h4');
    h4.innerText = ob.brand || "No Brand";

    let detailsDiv = document.createElement('div');
    detailsDiv.id = 'details';

    let h3DetailsDiv = document.createElement('h3');
    h3DetailsDiv.innerText = "Rs " + ob.price;

    let h3 = document.createElement('h3');
    h3.innerText = "Description";

    let para = document.createElement('p');
    para.innerText = ob.description;

    let productPreviewDiv = document.createElement('div');
    productPreviewDiv.id = 'productPreview';

    let h3ProductPreviewDiv = document.createElement('h3');
    h3ProductPreviewDiv.innerText = "Product Preview";
    productPreviewDiv.appendChild(h3ProductPreviewDiv);

    if (ob.photos && ob.photos.length > 0) {
        ob.photos.forEach((photo, i) => {
            let smallImg = document.createElement('img');
            smallImg.id = 'previewImg';
            smallImg.src = photo;

            smallImg.onclick = function () {
                imgTag.src = photo;
            };

            productPreviewDiv.appendChild(smallImg);
        });
    }

    let buttonDiv = document.createElement('div');
    buttonDiv.id = 'button';

    let buttonTag = document.createElement('button');
    buttonTag.innerText = "Add to Cart";

    buttonTag.onclick = function () {
        let order = id + " ";
        let counter = 1;

        if (document.cookie.indexOf(',counter=') >= 0) {
            order = id + " " + document.cookie.split(',')[0].split('=')[1];
            counter = Number(document.cookie.split(',')[1].split('=')[1]) + 1;
        }

        document.cookie = "orderId=" + order + ",counter=" + counter;
        document.getElementById("badge").innerHTML = counter;
    };

    buttonDiv.appendChild(buttonTag);

    mainContainer.appendChild(imageSectionDiv);
    mainContainer.appendChild(productDetailsDiv);

    productDetailsDiv.appendChild(h1);
    productDetailsDiv.appendChild(h4);
    productDetailsDiv.appendChild(detailsDiv);

    detailsDiv.appendChild(h3DetailsDiv);
    detailsDiv.appendChild(h3);
    detailsDiv.appendChild(para);

    productDetailsDiv.appendChild(productPreviewDiv);
    productDetailsDiv.appendChild(buttonDiv);
}

// ⭐ NEW BACKEND FETCH ⭐

const API_BASE_URL = "http://localhost:8000";

async function loadDetailsFromBackend() {
    try {
        const res = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!res.ok) throw new Error("Backend error");

        const data = await res.json();
        console.log("Backend Data:", data);
        dynamicContentDetails(data);

    } catch (error) {
        console.log("Failed:", error);
    }
}

loadDetailsFromBackend();
