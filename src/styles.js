import { StyleSheet, Platform } from 'react-native';

const FONT_PIXEL = 'PressStart2P';

export const retroStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#323C39',
        padding: 16,
        justifyContent: 'center',
    },

    column: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
    },

    // EFECTO PROFUNDIDAD
    card: {
        width: '100%',
        backgroundColor: '#1084AC', // Azul cian retro
        borderWidth: 0,
        padding: 18,
        alignItems: 'center',


        borderRightWidth: 6,
        borderBottomWidth: 6,
        borderColor: '#004058', // Azul sombra


        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderTopColor: '#50C8F0', // Azul claro brillo

        shadowColor: '#000',
        shadowOffset: { width: 8, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 0,
        elevation: 10,
    },

    img: {
        width: 110,
        height: 110,
        resizeMode: 'contain',
        marginBottom: 12,
        opacity: 0.9,
    },

    teamTitle: {
        fontSize: 12,
        color: '#FFFFFF',
        textAlign: 'center',
        fontFamily: FONT_PIXEL,
        lineHeight: 18,
        textTransform: 'uppercase',
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 1,
    },

    yearText: {
        fontSize: 9,
        color: '#FFD700',
        marginTop: 8,
        fontFamily: FONT_PIXEL,
    },

    // BOTÓN CON PROFUNDIDAD
    btnNext: {
        marginTop: 16,
        backgroundColor: '#E52521',
        borderBottomWidth: 5,
        borderRightWidth: 5,
        borderColor: '#8A100E',
        paddingVertical: 10,
        paddingHorizontal: 18,
    },

    btnText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontFamily: FONT_PIXEL,
        textAlign: 'center',
    },

    btnContinue: {
        marginTop: 40,
        backgroundColor: '#FFCC00',
        borderBottomWidth: 6,
        borderRightWidth: 6,
        borderColor: '#B28F00',
        paddingVertical: 20,
        width: '95%',
        alignSelf: 'center',
    },

    btnTextContinue: {
        color: '#000000',
        fontSize: 14,
        fontFamily: FONT_PIXEL,
        textAlign: 'center',
        letterSpacing: 1,
    },

    /* -------- SECCIÓN DETALLES -------- */

    fullCard: {
        backgroundColor: '#1084AC',
        borderWidth: 2,
        borderRightWidth: 5,
        borderBottomWidth: 5,
        borderColor: '#004058',
        padding: 12,
        alignItems: 'center',
        width: '90%',
        alignSelf: 'center',
    },

    bigImg: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 10,
    },

    // Estilo para el "VS" central
    vsContainer: {
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    vsText: {
        fontFamily: FONT_PIXEL,
        fontSize: 20,
        color: '#E52521',
        textShadowColor: '#000',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 1,
    },

    label: {
        fontSize: 8,
        color: '#00FF41',
        fontFamily: FONT_PIXEL,
        marginTop: 12,
        marginBottom: 6,
        textTransform: 'uppercase',
    },

    playerText: {
        fontSize: 9,
        color: '#FFFFFF',
        fontFamily: FONT_PIXEL,
        marginVertical: 3,
        textAlign: 'center',
    },

    detailTeamTitle: {
        fontSize: 12,
        color: '#1a1a1a',
        fontFamily: FONT_PIXEL,
        textAlign: 'center',
    },

    detailYearText: {
        fontSize: 8,
        color: '#FFCC00',
        fontFamily: FONT_PIXEL,
        marginTop: 2,
    },

    //MATCH SCREEN

    scoreBoard: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        gap: 15,
    },

    scoreText: {
        fontSize: 22,
        color: '#00FF41',
        fontFamily: FONT_PIXEL,
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
    },

    matchTeamsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    matchTeamBox: {
        alignItems: 'center',
        width: '45%',
        backgroundColor: '#1084AC',
        borderRightWidth: 4,
        borderBottomWidth: 4,
        borderColor: '#004058',
        padding: 10,
    },

    matchImg: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
        marginBottom: 6,
    },

    matchPlayersRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    playersColumn: {
        width: '48%',
        backgroundColor: '#0B5E7A',
        borderRightWidth: 4,
        borderBottomWidth: 4,
        borderColor: '#003447',
        padding: 6,
    },

    playerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },

    pointsRow: {
        flexDirection: 'row',
    },

    pointBtn: {
        backgroundColor: '#E52521',
        borderBottomWidth: 3,
        borderRightWidth: 3,
        borderColor: '#8A100E',
        paddingVertical: 6,
        paddingHorizontal: 8,
        marginLeft: 4,
    },

    pointText: {
        fontSize: 8,
        color: '#FFFFFF',
        fontFamily: FONT_PIXEL,
    },

    playerNameBox: {
        flex: 1,
        paddingRight: 6,
    },

    playerNameText: {
        fontSize: 8,
        color: '#FFFFFF',
        fontFamily: FONT_PIXEL,
    },

    //RESULT SCREEN 

    resultTitle: {
        fontSize: 18,
        color: '#00FF41',
        fontFamily: FONT_PIXEL,
        marginBottom: 20,
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
    },

    resultImg: {
        width: 140,
        height: 140,
        resizeMode: 'contain',
        marginBottom: 15,
    },

    resultBox: {
        alignItems: 'center',
        backgroundColor: '#1084AC',
        borderRightWidth: 4,
        borderBottomWidth: 4,
        borderColor: '#004058',
        padding: 12,
        width: '45%',
    },

    drawRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 10,
    },

    drawContainer: {
        alignItems: 'center',
        width: '100%',
    },



    //WINNER LAYOUT
    winnerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    winnerCard: {
        backgroundColor: '#1084AC',
        borderRightWidth: 5,
        borderBottomWidth: 5,
        borderColor: '#004058',
        padding: 16,
        alignItems: 'center',
        width: '85%',
    },

    winnerInfo: {
        alignItems: 'center',
        marginTop: 10,
    },

    winnerScore: {
        fontSize: 16,
        color: '#00FF41',
        fontFamily: FONT_PIXEL,
        marginTop: 6,
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
    },
    /* -------- TOP 5 -------- */

    topContainer: {
        marginTop: 35,
        backgroundColor: '#0B5E7A',
        borderRightWidth: 5,
        borderBottomWidth: 5,
        borderColor: '#003447',
        padding: 14,
        width: '95%',
        alignSelf: 'center',
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#004058',
        paddingBottom: 4,
    },

    topPosition: {
        fontSize: 10,
        color: '#FFD700',
        fontFamily: FONT_PIXEL,
        width: 30,
    },

    topName: {
        flex: 1,
        fontSize: 9,
        color: '#FFFFFF',
        fontFamily: FONT_PIXEL,
    },

    topPoints: {
        fontSize: 9,
        color: '#00FF41',
        fontFamily: FONT_PIXEL,
    },
   

});