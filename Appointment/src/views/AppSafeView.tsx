
import * as React from 'react';
import { TextStyle, View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppColors } from '../styles/colors';
import { IS_ANDROID } from '../constants/constants';

interface AppSafeViewProps {
    children: React.ReactNode
    style?: TextStyle
}

const AppSafeView = ({ children, style }: AppSafeViewProps) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={[styles.container, style]}>{children}</View>
        </SafeAreaView>
    );
};

export default AppSafeView;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.white,
        paddingTop: IS_ANDROID ? StatusBar.currentHeight || 0 : 0
    },
    container: {
        flex: 1
    }
});