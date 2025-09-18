
 async function Docs({params,}:{
 params: Promise<{slug: string[]}>
}) {
    const {slug }= await params
    if(slug?.length ==2){
        return <h1>viewing docs for feature {slug[0]} and concepts of {slug [1]}</h1>
    } else if (slug?.length ==1){
        return <h1>viewing docs for feature {slug[0]}</h1>
    }  
  return (
    <div>Docs home page</div>
  )
}

export default Docs