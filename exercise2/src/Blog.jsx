function Header(){
    return(
        <>
        <h1>My projects</h1>
        <p>This is a simple blog post.</p>
        
        </>
    )
}

function Post(){
    return(
        <>
        <h2>My First Post</h2>
        <p>This is the content of my first blog post.</p>
        </>
    )
}
function Footer(){
    return(
        <>
        <h2>My Blog</h2>
        <p>This is the footer of my blog.</p>
        </>
    )
}

function Blog(){
    return(
        <>

     <Header/>
    <Post/>
    <Footer/>
        
        </>
    )
    

}
export default Blog;