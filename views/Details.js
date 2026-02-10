import React from 'react';
import { StyleSheet, Text, View, Image, FlatList, SafeAreaView } from 'react-native';
import { teamImages } from '../src/images';
import { retroStyles as styles } from '../src/styles';
import { TouchableOpacity } from 'react-native';

export default function Details({ route, navigation }) {
    // Extraemos los dos equipos seleccionados que vienen de route.params
    const { t1, t2 } = route.params;

    // Función para renderizar cada bloque de equipo
    const renderTeam = (team) => (
        <View style={styles.fullCard}>
            {/* Muestra la imagen comparando el ID recibido con el route */}
            <Image source={teamImages[team.id]} style={styles.bigImg} />
            <Text style={styles.detailTeamTitle}>{team.name}</Text>
            <Text style={styles.detailYearText}>{team.year}</Text>

            <Text style={styles.label}>Quinteto Titular:</Text>
            {/* FlatList para listar los jugadores según los requisitos */}
            <FlatList
                data={team.starters}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Text style={styles.playerText}>{item.name}</Text>
                )}
                scrollEnabled={false} // Para que no choque con el scroll de la pantalla
            />
        </View>
    );

    // Renderiza los dos equipos con un separador en medio
    return (
        <SafeAreaView style={styles.container}>
            {/*contendor con la info de t1*/}
            {renderTeam(t1)}
            <View style={styles.separator} />
            {/*El VS para separar los dos contenedores*/}
            <View style={styles.vsContainer}>
                <Text style={styles.vsText}>V S</Text>
            </View>
            {/*contendor con la info de t2*/}
            {renderTeam(t2)}

            <TouchableOpacity
                style={styles.btnContinue}
                onPress={() => navigation.navigate('Match', { t1, t2 })}
            >
                <Text style={styles.btnTextContinue}>INICIAR PARTIDO</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}
