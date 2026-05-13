'use client'
import Icon from "@uiw/react-icon"
import { Button, Drawer, Input, Switch } from "antd"
import { useTheme } from "next-themes"
import { useState } from "react"
import { SearchBox } from "./searchBox/searchItem"

export const Header =() => {
    const  {theme , setTheme} = useTheme()
    const [open , setOpen] = useState<boolean>(false)
    return (
        <>
        <Drawer open={open} placement="left" onClose={() => setOpen(false)} className="bg-(--bg-surface-secondary)!" closeIcon={null}>
            <div className="w-full flex justify-between items-center">
                <Switch onChange={(e) => setTheme(e ? "light" : "dark") } />
                <h1 className="text-(--text-primary)">
                    {
                        theme == "light" ? "حالت روشن" : "حالت تاریک"
                    }
                </h1>
            </div>
        </Drawer>
        <div className="w-full flex justify-center items-center p-5" dir="rtl">
            <div className="w-[20%]">
                <Button type="text" className="bg-(--bg-surface-secondary)! max-md:h-10! ring-1 ring-gray-300">
                    <Icon type={"home"} className="text-(--text-primary)" />
                </Button>
            </div>
            <div className="w-[60%]">
                <SearchBox />
            </div>
            <div className="w-[20%] flex justify-end items-center">
                <Button type="text" className="bg-(--btn-primary-bg)! text-(--btn-primary-text)!">
                    پنل کاربری
                    <Icon type={"user"} />
                </Button>
                <Button type="text" className="bg-(--btn-primary-bg)! text-(--btn-primary-text)! mr-2" onClick={() => setOpen(true)}>
                    <Icon type={"menu"} />
                </Button>
            </div>
        </div>
        </>
    )
}