const iframeStr = `<iframe width="560" height="315" frameborder="0" allowfullscreen></iframe>`;

const movieDialogStr = `
    <dialog id="movie-dialog" popover>
        <div class="movie-dialog__close">
            <button
                title="Close"
                commandfor="movie-dialog" command="close"
                onClick="document.querySelector('#movie-dialog iframe').remove();"
            >❌</button>
        </div>
    </dialog>
`;

function showMovieDialog(movieUrl) {
    if (! document.querySelector("#movie-dialog")) {
        document.body.insertAdjacentHTML("beforeend", movieDialogStr);
    }
    if (! document.querySelector("#movie-dialog iframe")) {
        document.querySelector("#movie-dialog").insertAdjacentHTML("beforeend", iframeStr);
    }
    document.querySelector("#movie-dialog iframe").src = movieUrl;
    document.querySelector("#movie-dialog").show();
}
