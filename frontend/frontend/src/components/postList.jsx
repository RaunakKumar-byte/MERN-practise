import "./PostList.css";

function PostList({ posts }) {

    return (

        <div>

            {posts.map((post) => (

                <div
                    className="post-card"
                    key={post.id}
                >

                    <h3>@{post.username}</h3>

                    <p>{post.content}</p>

                </div>

            ))}

        </div>
    );
}

export default PostList;