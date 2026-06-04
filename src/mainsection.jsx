function MainSection(){
  let d=[{id:101,name:"p1",price:6700},
    {id:102,name:"p2",price:6000},
    {id:103,name:"p3",price:6400}
    
  ]
 return(
  <main className="main">
    
    <Cart id={d[0].id} name={d[0].name} price={d[0].price}/>
     <Cart id={d[1].id} name={d[1].name} price={d[1].price}/>
      <Cart id={d[2].id} name={d[2].name} price={d[2].price}/>
    
    
    </main>
 )
}
export default MainSection;

function Cart(props){
  console.log(props)  
  return(
    <>
<div className="cart">
  {props.id}
  <br />
  {props.name}
  {props.price}

</div>

    
    </>
  )  
}