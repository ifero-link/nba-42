import React from 'react';
import { View, Text, Image, SafeAreaView } from 'react-native';
import { teamImages } from '../src/images';
import { retroStyles as styles } from '../src/styles';

export default function Result({ route }) {
  const { t1, t2, score1, score2, players1, players2 } = route.params;

  const isDraw = score1 === score2;
  const winner = score1 > score2 ? t1 : t2;
  const winnerScore = score1 > score2 ? score1 : score2;

  // Saca tosos los los elementos del array y los mete dentro de uno nuevo.
  const allPlayers = [...players1, ...players2];

  // Saca los 5 primeros teniendo en cuenta los puntos ,se ordenan por puntos.
  const top5 = allPlayers
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.container}>

      {/*EMPATE*/}
      {isDraw ? (
        <View style={styles.drawContainer}>
          <Text style={styles.resultTitle}>EMPATE</Text>

          <View style={styles.drawRow}>
            <View style={styles.resultBox}>
              <Image source={teamImages[t1.id]} style={styles.resultImg} />
              <Text style={styles.teamTitle}>{t1.name}</Text>
              <Text style={styles.winnerScore}>{score1} PTS</Text>
            </View>

            <View style={styles.resultBox}>
              <Image source={teamImages[t2.id]} style={styles.resultImg} />
              <Text style={styles.teamTitle}>{t2.name}</Text>
              <Text style={styles.winnerScore}>{score2} PTS</Text>
            </View>
          </View>
        </View>
      ) : (

        /*GANADOR*/
        <View style={styles.winnerContainer}>
          <Text style={styles.resultTitle}>GANADOR</Text>

          <View style={styles.winnerCard}>
            <Image source={teamImages[winner.id]} style={styles.resultImg} />

            <View style={styles.winnerInfo}>
              <Text style={styles.teamTitle}>{winner.name}</Text>
              <Text style={styles.winnerScore}>{winnerScore} PTS</Text>
            </View>
          </View>
        </View>
      )}

      {/* TOP 5 */}
      <View style={styles.topContainer}>
        <Text style={styles.resultTitle}>TOP 5 JUGADORES</Text>

        {top5.map((player, index) => {
          // Color según resultado
          const playerColor = isDraw
            ? '#FFFFFF' // Empate
            : player.teamId === winner.id
              ? '#00FF41' // Gana -- verde
              : '#FF4136'; // Pierde -- rojo

          return (
            <View key={index} style={styles.topRow}>
              <Text style={styles.topPosition}>{index + 1}.</Text>

              <Text style={[styles.topName, { color: playerColor }]}>
                {player.name}
              </Text>

              <Text style={styles.topPoints}>{player.points} PTS</Text>
            </View>
          );
        })}
      </View>

    </SafeAreaView>
  );
}
