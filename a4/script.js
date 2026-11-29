const jobResults = document.getElementById("job-results");
const jobDetails = document.getElementById("job-details");
const searchBar = document.getElementById("job-search");
const saveBtn = document.getElementById("save-job");
const criteriaContainer = document.querySelector(".criteria-container");
const jobsPage = document.getElementById("jobsResultsPage");
const savedPage = document.getElementById("savedJobsPage");
const savedNotif = document.getElementById("save-confirmation");
const viewSaved = document.getElementById("view-saved");
const locationTag = document.getElementById("location-tag");
const returnSearch = document.getElementById("back-to-jobs");
const searchSuggestions = document.getElementById("autocomplete-dropdown");
const ottawaSuggestion = document.getElementById("ottawa-suggestion");
const torontoSuggestion = document.getElementById("toronto-suggestion");

let currentSelectedJob = null;
let saveTimeout = 0;


const searchPaths = {
    "software engineering internships in ottawa": "Ottawa",
    "software engineering internships in toronto": "Toronto",
    "software engineering internship in ottawa": "Ottawa",
    "software engineering internship in toronto": "Toronto"
};


function updateJobDetails(job){
    if (job){
        jobDetails.hidden = false;
        document.querySelector(".details-company").textContent = job.company;
        document.querySelector(".details-title").textContent = job.name;
        document.querySelector(".details-location").textContent = job.location;
        document.querySelector(".details-type").textContent = job.type;
        currentSelectedJob = job;
        savedNotif.hidden = true;

        const isSaved = savedJobs.some(savedJob => savedJob.id === job.id);
        if(isSaved){
            saveBtn.textContent = "Saved";
            saveBtn.disabled = true;
        } else{
            saveBtn.textContent = "Save";
            saveBtn.disabled = false;
        }
    } else {
        jobDetails.hidden = true;
    }
    document.getElementById("save-confirmation").hidden = true;

}


function populateJobResults(location){
    //clear everything, find matching jobs, create new buttons for each job posting
    jobResults.innerHTML = "";
    const matchingJobs = jobData.filter(job => job.location.toLowerCase() === location.toLowerCase());
    document.getElementById("results-count").textContent = `${matchingJobs.length} results`;
    if(matchingJobs.length !== 0){
        document.getElementById("criteria-section").hidden = false;
        document.getElementById("location-tag").value = "";
        document.getElementById("location-tag").placeholder = `Location: ${location}`;

        matchingJobs.forEach(job => {
            const jobPosting = document.createElement("button");

            jobPosting.className = "job-card";
            jobPosting.type = "button";
            jobPosting.dataset.jobId = job.id;

            jobPosting.innerHTML = `<div class="job-card-header">
                            <h2>${job.name}</h2>

                            <div class="job-card-tags">
                                <span class="mini-tag role-tag">${job.role}</span>
                                <span class="mini-tag type-tag">${job.type}</span>
                                <span class="mini-tag location-tag">${job.location}</span>
                            </div>
                        </div>

                        <p class="job-company">${job.company}</p>
                        <p class="job-location">${job.detailLocation}</p>`
            ;
            jobPosting.addEventListener("click", ()=>updateJobDetails(job));
            
            jobResults.appendChild(jobPosting);

            if(matchingJobs[0] === job){
                updateJobDetails(job);
            }
        });
    } else {
        jobDetails.hidden = true;
        jobResults.innerHTML = `<p>No results found in "${location}".</p>`;
    }


    
}

//take search and display based off whether it exists in the example searches or not
function displaySearchResults(searchQuery){
    jobsPage.hidden = false;
    savedPage.hidden = true;
    searchBar.value = searchQuery;
    const lowercaseSearch = searchQuery.toLowerCase().trim();

    const location = searchPaths[lowercaseSearch];

    if(location){
        populateJobResults(location);
    } else {
        populateJobResults("");
        document.getElementById("criteria-section").hidden = true;
        jobDetails.hidden = true;
        jobResults.innerHTML = `<p>No results found for search "${searchQuery}".</p>` 

    }
}

//search bar logic
searchBar.addEventListener("keydown", (event) => {
    //searched this up
    if(event.key === "Enter") {
        searchSuggestions.hidden = true;
        const newSearch = searchBar.value.trim();
        sessionStorage.setItem("searchQuery", newSearch);
        displaySearchResults(newSearch);
    }   else {
        const currentSearch = searchBar.value.trim().toLowerCase();
        if(currentSearch.includes("softw")){
            searchSuggestions.hidden = false;
        } else {
            searchSuggestions.hidden = true;
        }
    }
});
ottawaSuggestion.addEventListener("click", () =>{
    searchSuggestions.hidden = true;
    sessionStorage.setItem("searchQuery", "software engineering internship in ottawa");
    displaySearchResults("software engineering internship in ottawa");
});

torontoSuggestion.addEventListener("click", () =>{
    searchSuggestions.hidden = true;
    sessionStorage.setItem("searchQuery", "software engineering internship in toronto");
    displaySearchResults("software engineering internship in toronto");
});

returnSearch.addEventListener("click", (e)=>{
    e.preventDefault();

    displaySearchResults(savedSearch);
})

// save btn
saveBtn.addEventListener("click", () => {
    if(currentSelectedJob){
        savedJobs.push(currentSelectedJob);
        saveBtn.disabled = true;
        saveBtn.textContent = "Saved";

        savedNotif.hidden = false;

        //searched this up
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            savedNotif.hidden = true;
        }, 8000);
    }
});

locationTag.addEventListener("keydown", (event)=>{
    if(event.key === "Enter"){
        populateJobResults(locationTag.value.trim());
    }
});

//save page logic here
function displaySavedJobs(){
    jobsPage.hidden = true;
    savedPage.hidden = false;
    const savedEmpty = document.getElementById("saved-empty");
    const savedJobList = document.getElementById("saved-job-list");
    savedJobList.innerHTML = "";



    document.getElementById("saved-count").textContent = `${savedJobs.length} Saved Jobs`;
    if (savedJobs.length !== 0){
        savedJobList.hidden = false;
        savedEmpty.hidden = true;
        savedJobs.forEach(job => {
            const jobPosting = document.createElement("div");
            jobPosting.className = "job-card";
            jobPosting.dataset.jobId = job.id;

            jobPosting.innerHTML = `<div class="job-card-header">
                            <h2>${job.name}</h2>

                            <div class="job-card-tags">
                                <span class="mini-tag role-tag">${job.role}</span>
                                <span class="mini-tag type-tag">${job.type}</span>
                                <span class="mini-tag location-tag">${job.location}</span>
                            </div>
                        </div>
                        <p class="job-company">${job.company}</p>
                        <p class="job-location">${job.detailLocation}</p>
                        <button type="button" class="unsave-btn">Unsave</button>`
                        
            ;
            const unsaveBtn = jobPosting.querySelector(".unsave-btn");
            unsaveBtn.addEventListener("click", (event) => {
                //disable click event after clicking
                event.stopPropagation(); 
                
                savedJobs = savedJobs.filter(saved => saved.id !== job.id);
                
                displaySavedJobs();
            });
            savedJobList.appendChild(jobPosting);
        });
    } else {
        savedJobList.hidden = true;
        savedEmpty.hidden = false;
    }
}

viewSaved.addEventListener("click", () => displaySavedJobs());

//startup here
const savedSearch = sessionStorage.getItem("searchQuery") || "";
displaySearchResults(savedSearch);

