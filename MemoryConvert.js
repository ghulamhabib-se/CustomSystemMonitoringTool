function MemRound(mem)
{
    return Math.round(mem);
}
export function GetMemInByte(mem)
{
    return mem/1024;
}
export function GetMemInMB(mem)
{
    return GetMemInByte(mem)/1024;
}
export function GetMemInGB(mem)
{
    return MemRound(Number(GetMemInMB(mem)/1024));
}