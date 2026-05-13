export const getPageData = async (setPageData : any , service : any , keyToSet? : string) => {
    const res = await service()
    if (res.success) {
        if (keyToSet) setPageData(res.data[keyToSet])
        else setPageData(res.data)
    }
}