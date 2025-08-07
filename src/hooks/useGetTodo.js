import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function useGetTodo(url) {
    const [todo, setTodo] = useState([]);
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // console.log("useGetTodo called with URL:", url);
    useEffect(() => {
        const getTodo = async () => {
            setIsLoading(true);
            setIsError(false);
            try {
                const res = await axios.get(url+ '?_limit=10');
                if (!res?.data) {
                    setIsError(true);
                    throw new Error("No data found");
                }
                console.log("res", res);
                setTodo(res.data);
            } catch (error) {
                setIsError(true);
                console.log("Error fetching data:", error);
            } finally {
                setIsLoading(false);
            }
        }
        getTodo();
    }, [])

    // console.log(todo)
    // console.log(isError)
    // console.log(isLoading)

    return {
        todo,
        isError,
        isLoading,
    }
}
