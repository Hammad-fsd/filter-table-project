function filterTable() {
  var input = document.getElementById("myInput");
  var filter = input.value.toUpperCase();
  var table = document.getElementById("myTable");
  var rows = table.getElementsByTagName("tr");
  var i;

  for (i = 1; i < rows.length; i++) {
    if (rows[i].innerText.toUpperCase().indexOf(filter) > -1) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}
