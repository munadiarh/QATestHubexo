const loginCases = [
	{ user: 'standard_user', shouldSucceed: true },
	{ user: 'locked_out_user', shouldSucceed: false, errorContains: 'locked out' },
	{ user: 'problem_user', shouldSucceed: true },
	{ user: 'performance_glitch_user', shouldSucceed: true },
	// error_user is a special case, it state error but still success login, so the case will failed.
	{ user: 'error_user', shouldSucceed: true },
	{ user: 'visual_user', shouldSucceed: true },
];

module.exports = { loginCases };
