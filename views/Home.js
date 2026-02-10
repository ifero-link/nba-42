import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import data from '../src/teams.json'; // Importamos el JSON desde src
import { teamImages } from '../src/images'; // Importamos el mapa de imágenes
import { retroStyles as styles } from '../src/styles';

export default function Home({ navigation }) {
    // Índices para saber qué equipo mostrar en cada lado (empezamos con el 0 y el 1)
    const [indexLeft, setIndexLeft] = useState(0);
    const [indexRight, setIndexRight] = useState(1);

    const teams = data.teams;

    // Función para rotar al siguiente equipo
    const handleNext = (current, setter) => {
        /*  
            Calculamos cuál es el siguiente número
            Usamos el símbolo '%' (módulo) para que si llegamos al final (id 7), el siguiente vuelva a ser el 0. Así nunca se rompe la app.
        */
        const nextIndex = (current + 1) % teams.length;
        setter(nextIndex);
    };

    // Componente interno para no repetir código de la tarjeta de equipo
    const TeamCard = ({ teamIndex, onNext }) => {
        const team = teams[teamIndex]; // Saco los datos del equipo actual
        return (
            <View style={styles.card}>
                {/* teamImages[team.id] busca la foto usando el ID como clave */}
                <Image source={teamImages[team.id]} style={styles.img} />

                <Text style={styles.teamTitle}>{team.name}</Text>
                <Text style={styles.yearText}>{team.year}</Text>
                <TouchableOpacity style={styles.btnNext} onPress={onNext}>
                    <Text style={styles.btnText}>SIGUIENTE</Text>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.column}>
                {/*Cambia el indice el primer equipo*/}
                <TeamCard teamIndex={indexLeft} onNext={() => handleNext(indexLeft, setIndexLeft)} /> 
                {/*Cambia el indice del segundo equipo*/}
                <TeamCard teamIndex={indexRight} onNext={() => handleNext(indexRight, setIndexRight)} /> 
            </View>

            <TouchableOpacity
                style={styles.btnContinue}
                onPress={() => navigation.navigate('Details', { t1: teams[indexLeft], t2: teams[indexRight] })} // Envio los datos de los dos equipos seleccionados
            >
                <Text style={styles.btnTextContinue}>CONTINUAR</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
