import {Request, Response} from "express";
import {userService} from "../services/user.service";
import {IUserDTO} from "../interfaces/user.interface";
import {userRepository} from "../repository/user.repository";
import {StatusCodes} from "../enums/status-codes.enum";

class UserController {
    public async getAll(req: Request, res: Response) {
        const data = await userService.getAll()
        res.status(StatusCodes.OK).json(data)
    }

    public async getById(req: Request, res: Response) {
        const {id} = req.params;
        const data = await userService.getById(id);
        res.status(StatusCodes.OK).json(data)
    }

    public async create(req: Request, res: Response) {
        const user = req.body as IUserDTO;
        const data = await userRepository.create(user)
        res.status(StatusCodes.CREATED).json(data)
    }
}

export const userController = new UserController();