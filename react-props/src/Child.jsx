function Child(props) {
    const mark=99.99
    return (
       <>
            <h2>Child Component</h2>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
        
            {/* <h2>Name:{name}</h2>
            <p>Age: {age}</p>  
            <p>Mark:{mark}</p>  */}
            <p>{props.children}</p>
        </>

    )
}

export default Child