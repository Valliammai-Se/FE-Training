import axiosInstance from "../../interceptor/axiosInstance";
import { deserialize } from "serializr";
import { User } from "../../models/user.model";
import Notification from "../../shared/components/Notification";
import { NotificationTypes } from "../../enums/notificationTypes";
import { useState } from "react";
import { ApiRoutes } from "../../routes/routeConstants/apiRoutes";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes/routeConstants/appRoutes";

const UserService = () => {
	const navigate = useNavigate();

	const [error, setError] = useState<Error>();

	const { setAuthenticated } = AuthContext();

	const loginUser = async (data: User, setLoading: React.Dispatch<React.SetStateAction<boolean>>) => {
		setLoading(true);
		return axiosInstance
			.post(ApiRoutes.USER_LOGIN, data)
			.then((response) => {
				console.log("Login response", response);
				
				console.log(response);
				const user = deserialize(User, response.data["user"]);
				setAuthenticated(response.data.data.token, user);
				navigate(AppRoutes.PRODUCTSLIST);
			
			})
			.catch((error) => {
				console.log("Login failed", error);
				Notification({
					message: error.response.data.error.message || "Login failed",
					description: '',
					type: NotificationTypes.ERROR,
				});
			
				setError(error);
			})
			.finally(() => {
				setLoading(false);
			});
	};

	return {
		error,
		loginUser,
	};
};

export default UserService;
