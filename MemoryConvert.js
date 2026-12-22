export function GetMemInByte(mem)
{
    return mem/1024;
}
export function GetMemInMB(mem)
{
    GetMemInByte(mem)/1024;
}
export function GetMemInGB(mem)
{
    return GetMemInMB(mem)/1024;
}