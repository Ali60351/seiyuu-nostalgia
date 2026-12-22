module.exports = {
    publicPath: process.env.NODE_ENV === "production" ?
        "/seiyuu-nostalgia/" : "/",
    configureWebpack: {
        // axios mentions Buffer on a Node-only path; don't let webpack 4 polyfill it
        node: {
            Buffer: false
        }
    }
};