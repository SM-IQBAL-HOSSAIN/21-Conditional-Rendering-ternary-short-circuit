import React, { Component } from 'react';






class Event_Handeler_Class extends Component {


constructor(props) {
    super(props);
    

    this.state ={

        
changedValue :""


        
    }



}





handleOnchange =(e)=>{





this.setState({
           changedValue:e.target.value


           

        },()=>{

        });



}

    render() {



        return (
            <div>

<input type="text"  onChange={this.handleOnchange}/>

<p> {this.state.changedValue}</p>



             
            </div>
        );
    }
}

export default Event_Handeler_Class;