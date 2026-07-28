{
    interface ApiResponse<T>{
    success: boolean,
    data: T
    }

    const response : ApiResponse<string>={
    success: true,
    data: "This is a string response"
    }
}