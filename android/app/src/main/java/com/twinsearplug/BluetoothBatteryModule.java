package com.twinsearplug;

import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

public class BluetoothBatteryModule extends ReactContextBaseJavaModule {
    private final BluetoothAdapter bluetoothAdapter;

    public BluetoothBatteryModule(ReactApplicationContext reactContext) {
        super(reactContext);
        bluetoothAdapter = BluetoothAdapter.getDefaultAdapter();
    }

    @Override
    public String getName() {
        return "BluetoothBattery";
    }

    @ReactMethod
    public void getConnectedDeviceInfo(Promise promise) {
        if (bluetoothAdapter == null || !bluetoothAdapter.isEnabled()) {
            promise.reject("BluetoothError", "Bluetooth is not enabled or not available.");
            return;
        }

        for (BluetoothDevice device : bluetoothAdapter.getBondedDevices()) {
            if (device.getBondState() == BluetoothDevice.BOND_BONDED) {
                String deviceName = device.getName();
                int batteryLevel = device.getMetadata(BluetoothDevice.METADATA_BATTERY_LEVEL);
                promise.resolve("{\"name\":\"" + deviceName + "\", \"battery\":\"" + batteryLevel + "\"}");
                return;
            }
        }

        promise.reject("NoDeviceFound", "No connected Bluetooth device found.");
    }
}
