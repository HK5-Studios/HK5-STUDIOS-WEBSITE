function hiddenPic() {

	let message =
document.getElementById("message").value;

	if (message.trim().toLowerCase() === "the hk5 protocol") {

document.body.classList.add("secretPic");
	} else {

document.body.classList.remove("secretPic");

	}
}