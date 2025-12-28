import { Component } from "react";
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

// Child Component (Props example)
class CounterDisplay extends React.Component {
  render() {
    return (
      <Text style={styles.countText}>
        Count: {this.props.count}
      </Text>
    );
  }
}

// Main App Component
export default class App extends React.Component {
  constructor(props) {
    super(props);

    // Basic state (class component)
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  decrement = () => {
    this.setState({
      count: this.state.count - 1,
    });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Counter App</Text>

        
        <CounterDisplay count={this.state.count} />

        <View style={styles.buttonContainer}>
          <Button title="Increment" onPress={this.increment} />
          <Button title="Decrement" onPress={this.decrement} />
        </View>
      </View>
    );
  }
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  countText: {
    fontSize: 20,
    marginBottom: 20,
    borderWidth:1,
    borderColor:"#000",
    padding:10,
    borderRadius:5,
  },
  buttonContainer: {
    width: "60%",
    gap: 10,
  },
});
