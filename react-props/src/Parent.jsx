import Child from './Child.jsx'

function Parent() {
    return (
        <>
            <h1>Parent Component</h1>
            <Child name="Alice" age={25} />
            <Child name="Bob" age={20} />

            <Child name="marky" age={25}>
                <p>hai</p>
            </Child>
        </>
    )
}

export default Parent