// AppTabs.tsx
import React, { useState } from "react";
import { View, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import OptionsTSScreen from "./screens/OptionsTSScreen";
import EquityTSScreen from "./screens/EquityTSScreen";
import SweepsScreen from "./screens/SweepsScreen";
import BlocksScreen from "./screens/BlocksScreen";
import ChainsScreen from "./screens/ChainsScreen";

// ✅ named export
import { WatchlistProvider } from "./context/WatchlistContext";
// ✅ the UI to manage symbols
import WatchlistManager from "./components/WatchlistManager";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  const [inbox, setInbox] = useState<any[]>([]);

  return (
    <WatchlistProvider>
      <View style={{ flex: 1 }}>
        <Tab.Navigator screenOptions={{ headerTitle: "TradeFlash" }}>
          <Tab.Screen name="Options T&S" component={OptionsTSScreen} />
          <Tab.Screen name="Equity T&S" component={EquityTSScreen} />
          <Tab.Screen name="Sweeps" component={SweepsScreen} />
          <Tab.Screen name="Blocks" component={BlocksScreen} />
          <Tab.Screen name="Chains" component={ChainsScreen} />
          <Tab.Screen name="Watchlist" component={WatchlistManager} />
        </Tab.Navigator>
        {Platform.OS === "web" && (
          <View style={{ backgroundColor: "#0f172a", borderTopWidth: 1, borderTopColor: "#1e293b", paddingVertical: 4, paddingHorizontal: 16, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            <a href="https://winstockoptions.com" target="_blank" rel="noopener noreferrer"
               style={{ color: "#60a5fa", fontSize: 10, textDecoration: "none", fontWeight: "600", letterSpacing: 0.5 }}>
              TraderValue EdgeOS signals ↗
            </a>
            <span style={{ color: "#334155", fontSize: 10 }}>·</span>
            <a href="https://winstockoptions.com/options-strategy/long-call" target="_blank" rel="noopener noreferrer"
               style={{ color: "#60a5fa", fontSize: 10, textDecoration: "none" }}>
              Options strategies ↗
            </a>
            <span style={{ color: "#334155", fontSize: 10 }}>·</span>
            <a href="https://winstockoptions.com/sctr" target="_blank" rel="noopener noreferrer"
               style={{ color: "#60a5fa", fontSize: 10, textDecoration: "none" }}>
              SCTR scanner ↗
            </a>
          </View>
        )}
      </View>
    </WatchlistProvider>
  );
}

