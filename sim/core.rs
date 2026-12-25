// Each step operates directly on shared f64 fields. All units are metres and seconds.
#![no_std]
use core::panic::PanicInfo;
#[panic_handler] fn panic(_: &PanicInfo)->! { core::arch::wasm32::unreachable() }
const CAP: usize = 1024;
static mut BUFFER: [f64; CAP] = [0.; CAP];
#[no_mangle] pub extern "C" fn data() -> *mut f64 { core::ptr::addr_of_mut!(BUFFER).cast() }
#[no_mangle] pub extern "C" fn step(dt:f64, throttle:f64, turn:f64, brake:bool, walk:bool, count:usize) {
    let s=unsafe { &mut *core::ptr::addr_of_mut!(BUFFER) };
    let mut v=s[3];
    if walk {
        // Keep the launch velocity while airborne. Otherwise use separate
        // limits for pushing off, stopping and backpedalling.
        if s[1019]==0. {
            let limit=if throttle<0. { if brake {3.28} else {1.84} }
                else if brake {6.35} else {2.35};
            let target=throttle*limit;
            let accel=if target*v<0. || target.abs()<v.abs() {26.4} else {16.8};
            v+=(target-v).clamp(-accel*dt,accel*dt);
            s[2]+=turn*2.65*dt;
        }
        s[4]=turn;
    } else {
        // Slot 1020 is reserved for the active vehicle profile.
        let (sprint,resistance,brakes,max_speed,yaw)=if s[1020]==1. {
            (13.4,0.00665,26.5,43.,3.65)
        } else if s[1020]==2. {
            (12.05,0.00445,25.3,48.5,4.09)
        } else {
            (11.2,0.0043,23.,51.,4.8)
        };
        let accel= if throttle*v < -0.1 {19.} else if throttle<0. {6.5} else {sprint};
        v+=throttle*accel*dt;
        let drag = (resistance*v*v + 0.8 + if brake {brakes} else {0.})*dt;
        v=(v.signum()*(v.abs()-drag).max(0.)).clamp(-13.,max_speed);
        s[4]+=(turn-s[4])*(dt*10.).min(1.);
        s[2]+=s[4]*v/(yaw+v.abs()*0.78+0.009*v*v)*dt*if brake {1.6} else {1.};
    }
    s[3]=v;
    s[0]+=s[5]*v*dt;
    s[1]-=s[6]*v*dt;
    // Each NPC has a longitudinal coordinate, target velocity, lane and current velocity.
    for i in 0..count.min(128) {
        let j=8+i*4;
        let mut limit=s[j+1].abs();
        let sign=s[j+1].signum();
        let gap=(s[1]-s[j])*sign;
        if gap>0. && gap<26. && (s[7]-s[j+2]).abs()<2.25 {limit=limit.min((gap-5.).max(0.)*0.85);}
        // One phase slot per crossing, shared with JS. NPC centres stop
        // sufficiently early for the front bumper to clear the zebra crossing.
        let (k,at)=if s[j]<313. {(0,46.)}else if s[j]<884. {(1,580.)}else if s[j]<1551. {(2,1189.)}else if s[j]<2220. {(3,1913.)}else{(4,2528.)};
        let signal=s[520+k];
        if signal>0. {
            let stop=(at-s[j])*sign-(if k==4 {45.45} else {25.45});
            if stop>=0. && stop<34. && (signal==2. || stop>s[j+3]*s[j+3]/16.+0.16) {
                limit=limit.min(stop*0.79);
            }
        }
        let ahead=if i+8<count {j+32} else {8+(i%8)*4};
        let dist=(s[ahead]-s[j])*sign;
        if dist>0. && dist<26. {limit=limit.min((dist-5.).max(0.)*0.85);}
        s[j+3]+=(limit-s[j+3]).clamp(-12.*dt,4.*dt);
        s[j]+=sign*s[j+3]*dt;
        if s[j]>2890. {s[j]-=3180.;} else if s[j]< -290. {s[j]+=3180.;}
    }
}
