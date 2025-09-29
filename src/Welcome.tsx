import React, {Component} from 'react';

type welcomeProps = {
    name:string
}


class Welcome extends Component<welcomeProps>{
    render(){
        return <h1>Bem vindo, {this.props.name}!</h1>;
    }
}

export default Welcome