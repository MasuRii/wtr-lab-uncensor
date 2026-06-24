declare module "*.css";

type GMStorageValue = string | number | boolean | object | null;

declare function GM_getValue(key: string, defaultValue: boolean): boolean;
declare function GM_getValue(key: string, defaultValue: number): number;
declare function GM_getValue(key: string, defaultValue: string): string;
declare function GM_getValue<T = GMStorageValue>(key: string, defaultValue: T): T;
declare function GM_setValue(key: string, value: GMStorageValue): void;
declare function GM_registerMenuCommand(name: string, callback: () => void): void;
