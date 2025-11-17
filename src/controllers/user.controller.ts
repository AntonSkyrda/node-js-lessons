/* eslint-disable no-console*/
import { NextFunction, Request, Response } from "express";

import { StatusCodes } from "../enums/status-codes.enum";
import { IUserCreateDTO, IUserUpdateDTO } from "../interfaces/user.interface";
import { userRepository } from "../repository/user.repository";
import { userService } from "../services/user.service";

class UserController {
    public async getAll(req: Request, res: Response) {
        try {
            const data = await userService.getAll();
            res.status(StatusCodes.OK).json(data);
        } catch (error) {
            console.log(error.message);
        }
    }

    public async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const data = await userService.getById(id);
            res.status(StatusCodes.OK).json(data);
        } catch (error) {
            console.log(error.message);
        }
    }

    public async create(req: Request, res: Response, next: NextFunction) {
        try {
            const user = req.body as IUserCreateDTO;
            const data = await userRepository.create(user);
            res.status(StatusCodes.CREATED).json(data);
        } catch (error) {
            next(error);
        }
    }

    public async update(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const user = req.body as IUserUpdateDTO;
            const data = await userService.updateById(id, user);
            res.status(StatusCodes.OK).json(data);
        } catch (error) {
            next(error);
        }
    }

    public async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            await userService.deleteById(id);
            res.status(StatusCodes.NO_CONTENT).end();
        } catch (error) {
            next(error);
        }
    }
}

export const userController = new UserController();
