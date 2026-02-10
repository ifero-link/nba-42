import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { teamImages } from '../src/images';
import { retroStyles as styles } from '../src/styles';


export default function Match({ route, navigation }) {
    const { t1, t2 } = route.params;


    const [score1, setScore1] = useState(0);
    const [score2, setScore2] = useState(0);


    const renderPlayerButtons = (team, setScore) => (
        <FlatList
            data={team.starters}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <View style={styles.playerRow}>
                    <View style={styles.playerNameBox}>
                        <Text
                            style={styles.playerNameText}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {item.name}
                        </Text>
                    </View>
                    <View style={styles.pointsRow}>
                        <TouchableOpacity style={styles.pointBtn} onPress={() => setScore(s => s + 2)}>
                            <Text style={styles.pointText}>+2</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.pointBtn} onPress={() => setScore(s => s + 3)}>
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
                    {renderPlayerButtons(t1, setScore1)}
                </View>


                <View style={styles.playersColumn}>
                    {renderPlayerButtons(t2, setScore2)}
                </View>
            </View>


            {/* FINALIZAR */}
            <TouchableOpacity
                style={styles.btnContinue}
                onPress={() => navigation.navigate('Result', {
                    t1,
                    t2,
                    score1,
                    score2
                })}
            >
                <Text style={styles.btnTextContinue}>FINALIZAR PARTIDO</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}