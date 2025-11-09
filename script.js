// Wait for DOM to load
$(document).ready(function () {
  // Add new task
  $("#addBtn").click(function () {
    const task = $("#taskInput").val().trim();

    if (task !== "") {
      // Create <li> with delete button
      const listItem = $("<li></li>").text(task);
      const deleteBtn = $("<button class='deleteBtn'>Delete</button>");

      // Append delete button to list item
      listItem.append(deleteBtn);
      $("#taskList").append(listItem);

      // Clear input
      $("#taskInput").val("");
    } else {
      alert("Please enter a task!");
    }
  });

  // Mark task as completed
  $("#taskList").on("click", "li", function () {
    $(this).toggleClass("completed");
  });

  // Delete a task
  $("#taskList").on("click", ".deleteBtn", function (event) {
    event.stopPropagation(); // prevent li click event
    $(this).parent().fadeOut(300, function () {
      $(this).remove();
    });
  });
});
