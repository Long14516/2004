import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Feather } from '@expo/vector-icons';

export default function Filter({ navigation }: any) {
  const [categories, setCategories] = useState<string[]>(['Eggs']);
  const [brands, setBrands] = useState<string[]>(['Cocola']);

  const toggle = (value: string, list: string[], setList: any) => {
    if (list.includes(value)) {
      setList(list.filter((i) => i !== value));
    } else {
      setList([...list, value]);
    }
  };

 const Item = (label: string, list: string[], setList: any) => {
  const active = list.includes(label);

  return (
    <TouchableOpacity
      key={label}
      style={styles.item}
      onPress={() => toggle(label, list, setList)}
    >
      {/* CHECKBOX */}
      <View
        style={[
          styles.checkbox,
          active && styles.checkboxActive
        ]}
      >
        {active && <Text style={styles.check}>✓</Text>}
      </View>

      {/* TEXT */}
      <Text style={[styles.text, active && { color: '#53B175' }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
  navigation.navigate('ExploreMain', {
    filters: {
      categories,
      brands,
    },
  });
}}>
          <AntDesign name="close" size={22} />
        </TouchableOpacity>
        <Text style={styles.title}>Filters</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.box}>
        <Text style={styles.section}>Categories</Text>

        {Item('Eggs', categories, setCategories)}
        {Item('Noodles & Pasta', categories, setCategories)}
        {Item('Chips & Crisps', categories, setCategories)}
        {Item('Fast Food', categories, setCategories)}

        <Text style={[styles.section, { marginTop: 20 }]}>Brand</Text>

        {Item('Individual Collection', brands, setBrands)}
        {Item('Cocola', brands, setBrands)}
        {Item('Ifad', brands, setBrands)}
        {Item('Kazi Farmas', brands, setBrands)}
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
  navigation.navigate('ExploreMain', {
    filters: {
      categories,
      brands,
    },
  });
}}
      >
        <Text style={styles.buttonText}>Apply Filter</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F3F2',
    padding: 20,
    paddingTop:50,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
  width: 22,
  height: 22,
  borderWidth: 1.5,
  borderColor: '#ccc',
  borderRadius: 6, // bo góc
  justifyContent: 'center',
  alignItems: 'center',
},

checkboxActive: {
  backgroundColor: '#53B175',
  borderColor: '#53B175',
},

check: {
  color: '#fff',
  fontSize: 14,
  fontWeight: 'bold',
},

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  box: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },

  section: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10, 
    borderRadius:10,
     padding:10,
  },

  text: {
    marginLeft: 10,
    fontSize: 14,
  },

  button: {
    backgroundColor: '#53B175',
    padding: 18,
    borderRadius: 15,
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    marginTop:20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});