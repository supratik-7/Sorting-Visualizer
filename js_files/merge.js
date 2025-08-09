async function merge(ele, low, mid, high) {
    console.log('In merge()');
    console.log(`low=${low}, mid=${mid}, high=${high}`);
    const n1 = mid - low + 1;
    const n2 = high - mid;
    let left = new Array(n1);
    let right = new Array(n2);

    for (let i = 0; i < n1; i++) {
        await waitWhilePaused(delay); // ✅ pause-aware
        ele[low + i].style.background = 'orange';
        left[i] = ele[low + i].style.height;
    }
    for (let i = 0; i < n2; i++) {
        await waitWhilePaused(delay); // ✅ pause-aware
        ele[mid + 1 + i].style.background = 'yellow';
        right[i] = ele[mid + 1 + i].style.height;
    }
    await waitWhilePaused(delay); // ✅ pause-aware
    let i = 0, j = 0, k = low;
    while (i < n1 && j < n2) {
        await waitWhilePaused(delay); // ✅ pause-aware
        if (parseInt(left[i]) <= parseInt(right[j])) {
            ele[k].style.background = (n1 + n2) === ele.length ? 'green' : 'lightgreen';
            ele[k].style.height = left[i];
            i++;
        } else {
            ele[k].style.background = (n1 + n2) === ele.length ? 'green' : 'lightgreen';
            ele[k].style.height = right[j];
            j++;
        }
        k++;
    }
    while (i < n1) {
        await waitWhilePaused(delay); // ✅ pause-aware
        ele[k].style.background = (n1 + n2) === ele.length ? 'green' : 'lightgreen';
        ele[k].style.height = left[i];
        i++;
        k++;
    }
    while (j < n2) {
        await waitWhilePaused(delay); // ✅ pause-aware
        ele[k].style.background = (n1 + n2) === ele.length ? 'green' : 'lightgreen';
        ele[k].style.height = right[j];
        j++;
        k++;
    }
}

async function mergeSort(ele, l, r) {
    console.log('In mergeSort()');
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    await mergeSort(ele, l, m);
    await mergeSort(ele, m + 1, r);
    await merge(ele, l, m, r);
}

const mergeSortbtn = document.querySelector(".mergeSort");
mergeSortbtn.addEventListener('click', async function () {
    let ele = document.querySelectorAll('.bar');
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await mergeSort(ele, 0, ele.length - 1);
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
