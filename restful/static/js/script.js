function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            // Does this cookie string begin with the name we want?
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}
const csrftoken = getCookie('csrftoken');

function csrfSafeMethod(method) {
    // these HTTP methods do not require CSRF protection
    return (/^(GET|HEAD|OPTIONS|TRACE)$/.test(method));
}

// Use csrf token while doing post request, this will prevent 500 Server Error
$.ajaxSetup({
    crossDomain: false, // obviates need for sameOrigin test
    beforeSend: function(xhr, settings) {
        if (!csrfSafeMethod(settings.type)) {
            xhr.setRequestHeader("X-CSRFToken", csrftoken);
        }
    }
}); 

//
let currentPage = 1; // Initialize current page
let nextPageUrl = null; // URL for the next page
let previousPageUrl = null; // URL for the previous page

function loadClient(url) {
    $.ajax({
        url: url || "http://localhost:8000/api/client/?page=" + currentPage,
        dataType: "json",
        success: function (response) {
            console.log(response); // Log the response to check its structure
            let trHTML = '';
            $.each(response.results, function (i, item) {
                trHTML += "<tr><th>" + item.id + "</th><td>" + item.entity + "</td><td>" + item.code + "</td><td>" + item.year + "</td><td>" + item.cell_subs + "</td><td>" + item.internet_users + "</td><td> <button class='btn btn-success update btn-sm' id=" + item.id + " data-toggle='modal' data-target='#editClient'>Update</button> <button class='btn btn-danger btn-sm delete' id=" + item.id + " data-toggle='modal' data-target='#deleteClient'>Delete</button></td></tr>";
            });
            $('#Client-Records tbody').html(trHTML); // Clear previous records and append new ones
        const itemsPerPage = 20; // Set this to the number of items you want per page
        const totalItems = response.count; // Total number of items from the response
        const totalPages = Math.ceil(totalItems / itemsPerPage);
            // Update pagination info
            nextPageUrl = response.next; // Get the next page URL
            previousPageUrl = response.previous; // Get the previous page URL
            $('#pageInfo').text(`Page ${currentPage} of ${totalPages}`);

            // Enable/disable pagination buttons
            $('#prevPage').parent().toggleClass('disabled', !previousPageUrl);
            $('#nextPage ').parent().toggleClass('disabled', !nextPageUrl);
        },
        error: function (xhr, status, error) {
            console.error("Error fetching system:", error);
        }
    });
}

// Load the first page of on initial load
loadClient();

// Event handler for Previous button
$('#prevPage').click(function (e) {
    e.preventDefault(); // Prevent default anchor behavior
    if (previousPageUrl) {
        currentPage--; // Decrement current page
        console.log(`Current Page: ${currentPage}`); // Debugging statement
        loadClient(previousPageUrl); // Load from previous page URL
    }
});

// Event handler for Next button
$('#nextPage').click(function (e) {
    e.preventDefault(); // Prevent default anchor behavior
    if (nextPageUrl) {
        currentPage++; // Increment current page
        console.log(`Current Page: ${currentPage}`); // Debugging statement
        loadClient(nextPageUrl); // Load from next page URL
    }
});

$('#create').click(function(){ 
    $("#add-Client").trigger('reset');
});

//Save New Client Button
$(function() { 
        $('#addClient').on('submit', function(e) { 
            e.preventDefault();  

            let myurl = "http://localhost:8000/api/client/add/";

        $.ajax({
            type : 'POST',
            url : myurl,
            data : $("#addClient :input").serializeArray(),
            dataType: "json",
            success: function(data){
                alert("Client Added!");
                location.reload();
            },
            error:function(data){
                alert("Client Not Added!");
                location.reload();
            }
        });
    });
});

//Edit Clients API
$('#Client-Records').on('click', '.update', function(e){
    e.preventDefault();
    
    let id = $(this).attr('id');
    $('input[id=Myid]').val(id);

    let myurl = "http://localhost:8000/api/client/"+id+"/";

    $( "#p-entity" ).change(function() {
        $('input[name=entity]').val($(this).val());
    });
    $( "#p-code" ).change(function() {
        $('select[name=code]').val($(this).val());
    });
    $( "#p-year" ).change(function() {
        $('input[name=year]').val($(this).val());
    });
    $( "#p-cell_subs" ).change(function() {
        $('input[name=cell_subs]').val($(this).val());
    });
     $( "#p-internet_users" ).change(function() {
        $('input[name=internet_users]').val($(this).val());
    });

    $.ajax({
        async: true,
        url:myurl,
        method:'GET',
        success: function(result){
            $('input[name="entity"]').val(result.entity);
            $('input[name="code"]').val(result.code);
            $('input[name="year"]').val(result.year);
            $('input[name="cell_subs"]').val(result.cell_subs);
            $('input[name="internet_users"]').val(result.internet_users);
        }
    });

});

//Save Edited Client Button
$(function() { 
        $('#editClient').on('submit', function(e) { 
            e.preventDefault();  

            let id = $("#Myid").attr("value");
            console.log(id);

            let myurl = "http://localhost:8000/api/client/edit/"+id+"/";

        $.ajax({
            type : 'PUT',
            url : myurl,
            data : $("#editClient :input").serializeArray(),
            dataType: "json",
            success: function(data){
                alert("Client Updated!");
                location.reload();
            },
            error:function(data){
                alert("Client Not Updated!");
                location.reload();
            }
        });
    });
});

//Delete Clients API
$('#Client-Records').on('click', ".delete", function(e){
    e.preventDefault();
    
    let id = $(this).attr('id');
    $('input[id=Myid]').val(id);
    console.log(id)

    let myurl = "http://localhost:8000/api/client/"+id+"/";

    $.ajax({
        async: true,
        url:myurl,
        method:'GET',
        success: function(result){
            $('input[name="id"]').val(result.id);
        }
    });

});

//Save Delete Clients Button
$(function() { 
        $('#deleteClient').on('submit', function(e) { 
            e.preventDefault(); 

            let id = $("#Myid").attr("value");
            console.log(id);

        let myurl = "http://localhost:8000/api/client/delete/"+id+"/";

        $.ajax({
            async: true,
            url:myurl,
            method:'DELETE',
            success: function(result){
                location.reload();
            },
            error:function(result){
                alert("Client Not Deleted!");
                location.reload();
            }
        });

    });
});   