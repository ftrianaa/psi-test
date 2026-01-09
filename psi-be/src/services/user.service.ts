const userService = async (payload: any) => {
    const { results = 10, page = 1, search = null } = payload;
    const data = await fetch(`https://randomuser.me/api?results=${results}&page=${page}&seed=9021128323b842dc`).then(res => res.json());

    let users = data.results.map((user: any) => ({
        name: `${user.name.title}, ${user.name.first} ${user.name.last}`,
        location: `${user.location.street.number},${user.location.street.name}, ${user.location.city},${user.location.state}, ${user.location.country}`,
        email: user.email,
        age: user.registered.age,
        phone: user.phone,
        cell: user.cell,
        picture: Object.values(user.picture)
    }));

    if (search !== null) {
        users = users.filter((user: any) => 
            user.name.toLowerCase().includes(decodeURIComponent(search).toLowerCase())
        );
    }

    const pagination = {
        ...data.info
    }

    const responseData = {
        message: 'Users fetched successfully',
        status: true,
        data: users,
        pagination
    };

    return responseData;
}

export { userService };