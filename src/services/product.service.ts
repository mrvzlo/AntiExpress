import type BaseProduct from "../models/base-product";
import { callApi } from "./base.service";

export const getProducts = (page: number) => callApi<BaseProduct[]>(`products?page=${page}`);
