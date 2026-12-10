const getAllDirectories = async (apiDirsAddr) => {
    try {
        var response = await fetch(apiDirsAddr, {
            method: "GET",
            credentials: 'include',
        });
        if (!response.ok) {
            console.log(await response.json());
            throw new Error(response.statusText);
        }
        return await response.json();
    } catch (error) {
        console.error("Error:", error);
        //throw error;
    }
}