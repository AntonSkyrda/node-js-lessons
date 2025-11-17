import { StatusCodes } from "../enums/status-codes.enum";
import { ApiError } from "../errors/api.errors";
import {
    IUser,
    IUserCreateDTO,
    IUserUpdateDTO,
} from "../interfaces/user.interface";
import { userRepository } from "../repository/user.repository";

class UserService {
    public getAll(): Promise<IUser[]> {
        return userRepository.getAll();
    }

    public async getById(userId: string): Promise<IUser> {
        const user = await userRepository.getById(userId);
        if (!user) {
            throw new ApiError("User not found", StatusCodes.NOT_FOUND);
        }
        return user;
    }

    public create(user: IUserCreateDTO): Promise<IUser> {
        return userRepository.create(user);
    }

    public async updateById(
        userId: string,
        user: IUserUpdateDTO,
    ): Promise<IUser> {
        const data = userRepository.getById(userId);
        if (!data) {
            throw new ApiError("User not found", StatusCodes.NOT_FOUND);
        }
        return await userRepository.updateById(userId, user);
    }

    public async deleteById(userId: string): Promise<void> {
        const data = userRepository.getById(userId);
        if (!data) {
            throw new ApiError("User not found", StatusCodes.NOT_FOUND);
        }
        await userRepository.deleteById(userId);
    }

    public async isEmailUnique(email: string): Promise<void> {
        const user = userRepository.getByEmail(email);

        if (user) {
            throw new ApiError(
                "User is already exists",
                StatusCodes.BAD_REQUEST,
            );
        }
    }
}

export const userService = new UserService();
