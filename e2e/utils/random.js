function randomString(length = 6) {
	return Math.random().toString(36).substring(2, 2 + length);
}

function randomInt(min = 10000, max = 99999) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

module.exports = { randomString, randomInt };
