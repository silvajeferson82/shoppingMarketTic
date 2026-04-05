import http from '../../http-common'

interface Login {
	email: string,
	password: string,
}

interface ReturnDataLogin {
	result: { acessToken: string },
	user: {
		email: string,
	  username: string,
		id: number,
	}
}

interface SaveLoginUser {
	acessToken: string,
	user: {
		email: string,
	  username: string,
		id: number,
	}
}

const authService = {
	async authenticate(data: Login) {
		const response = await http.post<ReturnDataLogin>("/login", data)
		return response.data;	
	},

	setLoggedUser(data: ReturnDataLogin) {
		const parseData = JSON.stringify(data)
		localStorage.setItem("loggedUser", parseData)
	},

	getLoggedUser() {
		const loggedUser = localStorage.getItem("loggedUser")
		if(!loggedUser) {
			return null
		}
		try {
			const parseData: SaveLoginUser = JSON.parse(loggedUser)
			return parseData
		} catch (error) {
			console.log(error)
			return null
		}
	},

	cleanLoggedUser() {
		localStorage.clear()

	},
}

export default authService