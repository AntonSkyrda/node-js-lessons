import { IUser, IUserDTO } from "../interfaces/user.interface";
import { userRepository } from "../repository/user.repository";

class UserService {
    public getAll(): Promise<IUser[]> {
        return userRepository.getAll();
    }

    public getById(userId: string): Promise<IUserDTO> {
        return userRepository.getById(userId);
    }

    public create(user: IUserDTO): Promise<IUser> {
        return userRepository.create(user);
    }
}

export const userService = new UserService();
