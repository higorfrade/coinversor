import { StyleSheet } from "react-native";
import { colors } from './src/styles/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg
    },
    scrollView: {
        flexGrow: 1
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingVertical: 80,
        paddingBottom: 24
    },
    header: {
        marginBottom: 32
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 16,
        textAlign: 'center'
    },
    subTitle: {
        color: colors.textSecondary,
        fontSize: 16
    },
    card: {
        backgroundColor: colors.cardBg,
        borderRadius: 16,
        padding: 24,
        marginBottom: 24
    },
    label: {
        color: colors.textSecondary,
        marginBottom: 8,
        fontSize: 14
    },
    currencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBottom: 12,
        alignItems: 'center',
        justifyContent: 'center'
    },
    swapButton: {
        backgroundColor: colors.textSecondary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24
    },
    swapButtonText: {
        color: colors.text,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600'
    },
    convertButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24
    },
    convertpButtonDisabled: {
        backgroundColor: colors.disabled
    }
})