import { NextFunction, Request, Response } from "express";

import { StatusCodes } from "../enums/status-codes.enum";
import { TokenTypeEnum } from "../enums/token-type.enum";
import { ApiError } from "../errors/api.errors";
import { IRefresh, ITokenPayload } from "../interfaces/token.interface";
import { tokenService } from "../services/token.service";
import { userService } from "../services/user.service";

class AuthMiddleware {
    public async checkAccessToken(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const authorizationHeader = req.headers.authorization;
            if (!authorizationHeader) {
                throw new ApiError(
                    "No token provided",
                    StatusCodes.UNAUTHORIZED,
                );
            }
            const accessToken = authorizationHeader.split(" ")[1];
            if (!accessToken) {
                throw new ApiError(
                    "No token provided",
                    StatusCodes.UNAUTHORIZED,
                );
            }
            const tokenPayload = tokenService.verifyToken(
                accessToken,
                TokenTypeEnum.ACCESS,
            );
            const isTokenExists = await tokenService.isTokenExists(
                accessToken,
                TokenTypeEnum.ACCESS,
            );
            if (!isTokenExists) {
                throw new ApiError("Invalid token", StatusCodes.UNAUTHORIZED);
            }
            req.res.locals.tokenPayload = tokenPayload;
            next();
        } catch (error) {
            next(error);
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
                TokenTypeEnum.REFRESH,
            );

            const isTokenExists = await tokenService.isTokenExists(
                refreshToken,
                TokenTypeEnum.REFRESH,
            );
            if (!isTokenExists) {
                throw new ApiError("Invalid token", StatusCodes.FORBIDDEN);
            }
            const isActive = await userService.isActive(tokenPayload.userId);

            if (!isActive) {
                throw new ApiError(
                    "Account is not active",
                    StatusCodes.FORBIDDEN,
                );
            }
            req.res.locals.tokenPayload = tokenPayload;

            next();
        } catch (error) {
            next(error);
        }
    }

    public isAdmin(req: Request, res: Response, next: NextFunction) {
        try {
            const { role } = req.res.locals.tokenPayload as ITokenPayload;
            if (role !== "admin") {
                throw new ApiError("No has permission", StatusCodes.FORBIDDEN);
            }
            next();
        } catch (error) {
            next(error);
        }
    }
}

export const authMiddleware = new AuthMiddleware();
