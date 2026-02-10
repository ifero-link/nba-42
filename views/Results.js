import React from 'react';
import { View, Text, Image, SafeAreaView } from 'react-native';
import { teamImages } from '../src/images';
import { retroStyles as styles } from '../src/styles';

export default function Result({ route }) {
  const { t1, t2, score1, score2 } = route.params;

  const isDraw = score1 === score2;
  const winner = score1 > score2 ? t1 : t2;
  const winnerScore = score1 > score2 ? score1 : score2;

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

    </SafeAreaView>
  );
}
