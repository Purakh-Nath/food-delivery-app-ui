# FoodApp - Food Delivery Mobile Application UI

Modern food delivery app UI built with React Native, Expo SDK 55, React Navigation v7+, and TypeScript.

## Overview

**App Demo:** [Watch on YouTube](https://youtube.com/shorts/X8atBgKLsZI?feature=share)

FoodApp is a comprehensive food delivery application featuring:
- Authentication & Authorization
- Restaurant Browsing
- Smart Shopping Cart
- Search & Discovery
- Order History
- User Profile
- Type-Safe (TypeScript)

## Architecture

- **Design System:** Colors, spacing, typography, and radius tokens.
- **State Management:** React Context API for Auth and Cart with AsyncStorage persistence.
- **Navigation:** React Navigation v7+ handling Stacks and Bottom Tabs.
- **Components:** Reusable UI elements (Button, Card, Input, SearchBar, etc.).



## Features

- **Authentication:** Mock login flow with persistent sessions.
- **Cart:** Real-time price calculations (subtotal, tax, delivery).
- **Mock Data:** Realistic restaurant and menu item data, fully typed.
- **Deep Linking:** Universal links configuration included.

## Dependencies

- **Core:** expo (~55.0.26), react (19.2.0), react-native (0.83.6)
- **Navigation:** @react-navigation/native (^7.2.4)
- **State:** @react-native-async-storage/async-storage
