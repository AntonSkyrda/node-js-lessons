import { NextFunction, Request, Response } from "express";

import { StatusCodes } from "../enums/status-codes.enum";
import { ApiError } from "../errors/api.errors";
import { IRefresh } from "../interfaces/token.interface";
import { tokenService } from "../services/token.service";

class AuthMiddleware {
    public async checkAccessToken(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const authorizationHeder = req.headers.authorization;
            if (!authorizationHeder) {
                throw new ApiError(
                    "No token provided",
                    StatusCodes.UNAUTHORIZED,
                );
            }
            const accessToken = authorizationHeder.split(" ")[1];
            if (!accessToken) {
                throw new ApiError(
                    "No token provided",
                    StatusCodes.UNAUTHORIZED,
                );
            }
            const tokenPayload = tokenService.verifyToken(
                accessToken,
                "access",
            );
            const isTokenExists = await tokenService.isTokenExists(
                accessToken,
                "accessToken",
            );

            if (!isTokenExists) {
                throw new ApiError("Invalid token", StatusCodes.UNAUTHORIZED);
            }
            req.res.locals.tokenPayload = tokenPayload;
            next();
        } catch (err) {
            next(err);
        }
    }

    public async checkRefreshToken(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { refreshToken } = req.body as IRefresh;

            if (!refreshToken) {
                throw new ApiError(
                    "No refresh token provided",
                    StatusCodes.FORBIDDEN,
                );
            }

            const tokenPayload = tokenService.verifyToken(
                refreshToken,
                "refresh",
            );

            const isTokenExists = await tokenService.isTokenExists(
                refreshToken,
                "refreshToken",
            );

            if (!isTokenExists) {
                throw new ApiError("Invalid token", StatusCodes.FORBIDDEN);
            }

            req.res.locals.tokenPayload = tokenPayload;

            next();
        } catch (err) {
            next(err);
        }
    }
}

export const authMiddleware = new AuthMiddleware();
