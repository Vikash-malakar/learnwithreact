import { useState } from "react"



function Com (){
let [data,setData] = useState(({name:'',age:'',city:''}))



function handing(e){
    let { name,value } = e.target
    setData({...data,[name]:value})
    
   

}
function Submit(e){
 e.preventDefault()
  console.log(data);
  
}
   


    return (
        <>
        <form action="" onSubmit={Submit}>
             <label htmlFor=""> name</label>
              <input type="text"  name="name" onChange={handing} /> <br /> <br />



                    <label htmlFor=""> age</label>
              <input type="text" name="age" onChange={handing} /> <br /> <br />



                    <label htmlFor=""> city</label>
              <input type="text" name="city" onChange={handing} /> <br /> <br />

              <input type="submit" />

        </form>
        
        
        </>
    )
}
export default Com