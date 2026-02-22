import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { teamImages } from '../src/images';
import { retroStyles as styles } from '../src/styles';
import { calcularNuevoMarcador } from '../tests/rules'; // Coger la función de las pruebas para calcular los puntos.


export default function Match({ route, navigation }) {
    const { t1, t2 } = route.params;


    const [score1, setScore1] = useState(0);
    const [score2, setScore2] = useState(0);

    // necesitamos poder almacenar los puntos por cada jugador
    //id: 1, name: "Michael Jordan", points: 0 se añade una nueva propiedad puntos para poder pasarlo a la view de results.
    // ...p copia los datos, + añade cosas en este caso puntos
    // Para poder mostrar de que equipo es se añade tambien el id del equipo
    const [players1, setPlayers1] = useState(
        t1.starters.map(p => ({ ...p, points: 0, teamId: t1.id }))
    );

    const [players2, setPlayers2] = useState(
        t2.starters.map(p => ({ ...p, points: 0, teamId: t2.id }))
    );

    // Se ha modificado el onPress para que guarde la puntuación y ademas actualize la información de los jugadores, 
    // recorre la lista de jugadores y comprueba quien a hecho el punto si el id coincide se le suman los puntos si no se queda igual.
    const renderPlayerButtons = (players, setPlayers, score, setScore) => (
        <FlatList
            data={players}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
                <View style={styles.playerRow}>
                    <View style={styles.playerNameBox}>
                        <Text style={styles.playerNameText} numberOfLines={1} ellipsizeMode="tail">
                            {item.points} {item.name}
                        </Text>
                    </View>

                    <View style={styles.pointsRow}>
                        <TouchableOpacity
                            style={styles.pointBtn}
                            onPress={() => {
                                setScore(calcularNuevoMarcador(score, 2));
                                setPlayers(prev =>
                                    prev.map(p =>
                                        p.id === item.id
                                            ? { ...p, points: calcularNuevoMarcador(p.points, 2) }
                                            : p
                                    )
                                );
                            }}
                        >
                            <Text style={styles.pointText}>+2</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.pointBtn}
                            onPress={() => {
                                setScore(calcularNuevoMarcador(score, 3));
                                setPlayers(prev =>
                                    prev.map(p =>
                                        p.id === item.id
                                            ? { ...p, points: calcularNuevoMarcador(p.points, 3) }
                                            : p
                                    )
                                );
                            }}
                        >
                            <Text style={styles.pointText}>+3</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        />
    );



    return (
        <SafeAreaView style={styles.container}>
            {/* MARCADOR */}
            <View style={styles.scoreBoard}>
                <Text style={styles.scoreText}>{score1}</Text>
                <Text style={styles.vsText}>-</Text>
                <Text style={styles.scoreText}>{score2}</Text>
            </View>


            {/* EQUIPOS */}
            <View style={styles.matchTeamsRow}>
                <View style={styles.matchTeamBox}>
                    <Image source={teamImages[t1.id]} style={styles.matchImg} />
                    <Text style={styles.teamTitle}>{t1.name}</Text>
                </View>


                <View style={styles.matchTeamBox}>
                    <Image source={teamImages[t2.id]} style={styles.matchImg} />
                    <Text style={styles.teamTitle}>{t2.name}</Text>
                </View>
            </View>


            {/* BOTONES JUGADORES */}
            <View style={styles.matchPlayersRow}>
                <View style={styles.playersColumn}>
                    {renderPlayerButtons(players1, setPlayers1, score1, setScore1)}
                </View>


                <View style={styles.playersColumn}>
                    {renderPlayerButtons(players2, setPlayers2, score2, setScore2)}
                </View>
            </View>


            {/* FINALIZAR */}
            <TouchableOpacity
                style={styles.btnContinue}
                onPress={() => navigation.navigate('Result', {
                    t1,
                    t2,
                    score1,
                    score2,
                    players1,
                    players2
                })}
            >
                <Text style={styles.btnTextContinue}>FINALIZAR PARTIDO</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}