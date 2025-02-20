#import <React/RCTBridgeModule.h>
#import <CoreBluetooth/CoreBluetooth.h>

@interface BluetoothBattery : NSObject <RCTBridgeModule>
@end

@implementation BluetoothBattery

RCT_EXPORT_MODULE();

RCT_REMAP_METHOD(getConnectedDeviceInfo,
                 getConnectedDeviceInfoWithResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
    CBCentralManager *centralManager = [[CBCentralManager alloc] init];
    NSArray *connectedDevices = [centralManager retrieveConnectedPeripheralsWithServices:@[]];

    if (connectedDevices.count > 0) {
        CBPeripheral *device = connectedDevices.firstObject;
        resolve(@{@"name": device.name ?: @"Unknown", @"battery": @"Unknown"});
    } else {
        reject(@"NoDeviceFound", @"No connected Bluetooth device found.", nil);
    }
}

@end
