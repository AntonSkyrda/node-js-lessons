import { NextFunction, Request, Response } from "express";

import { StatusCodes } from "../enums/status-codes.enum";
import { IUserCreateDTO } from "../interfaces/user.interface";
import { authService } from "../services/auth.service";

class AuthController {
    public async signUp(req: Request, res: Response, next: NextFunction) {
        try {
            const body = req.body as IUserCreateDTO;
            const data = await authService.signUp(body);
            res.status(StatusCodes.CREATED).json(data);
        } catch (err) {
            next(err);
        }
    }

    public async signIn(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as any;

            const data = await authService.signIn(dto);
            res.status(StatusCodes.OK).json(data);
        } catch (err) {
            next(err);
        }
    }
}

export const authController = new AuthController();
