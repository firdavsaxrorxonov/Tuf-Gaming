import React, { useState, useEffect } from 'react'
import axios from 'axios'

function AxiosApi() {
    const [post, setPosts] = useState([]);

    // API
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then(response => {
                if (response.status == 200) {
                    setPosts(response.data)
                }
            })
            .catch(error => {
                console.log(error);
            })
    }, [])


    return (
        <div>
            {
                post.length > 0 && post.map((post, index) => {
                    return (
                        <div key={index}>
                            <h3>{post.id}</h3>
                            <h3>{post.title}</h3>
                            <h3>{post.body}</h3>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default AxiosApi