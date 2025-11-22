$(document).ready(function () {
  $("#add").click(function () {
    var user1 = $("#fnumber").val();
    var user2 = $("#snumber").val();

    if (
      user1 == "" ||
      user2 == "" ||
      isNaN(user1) ||
      isNaN(user2) ||
      fnumber == "" ||
      snumber == ""
    ) {
      $("#message").html("Please enter a number in both fields");
      $("#message").css("color", "black");
    } else {
      var total = parseInt(user1) + parseInt(user2);

      $(ans).val(total);
    }
  });
  $("#multiply").click(function () {
    var user1 = $("#fnumber").val();
    var user2 = $("#snumber").val();

    if (
      user1 == "" ||
      user2 == "" ||
      isNaN(user1) ||
      isNaN(user2) ||
      fnumber == "" ||
      snumber == ""
    ) {
      $("#message").html("Please enter a number in both fields");
      $("#message").css("color", "black");
    } else {
      var total = parseInt(user1) * parseInt(user2);

      $(ans).val(total);
    }
  });
});
