function validateForm() {
    let user = document.forms["grocery-list"]["user"].value;
    document.forms["grocery-list"]["user"].value = user.trim();
    if (user.trim() === "") {
        alert("name is empty!");
        return false;
    }
    return true;
}
