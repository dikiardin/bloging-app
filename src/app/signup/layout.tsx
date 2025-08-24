import * as React from "react";

export interface IAuthorLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({children}: IAuthorLayoutProps){
    return <section>{children}</section>;
}