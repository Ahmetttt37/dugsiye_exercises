
const Lists = ({ Users }) => {
    return (
        <div>
            <h2>User List</h2>

            {Users.length > 0 ? (
                <ul>
                    {Users.map((user) => (
                        <li key={user.id}>
                            {user.name} ({user.email})
                        </li>
                    ))}
                </ul>
            ) : (
                <p>User not found</p>
            )}
        </div>
    );
};

export default Lists;
