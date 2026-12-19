#include "lens.h"
#include "track.h"
#include "sand.h"
#include "rail.h"
#include "sea.h"
#include "meadow.h"
#include "tea.h"
#include "snow.h"
#include "orbit.h"
#include "daybreak.h"
void render(){
  switch(scene){
    case 0: sand(); mirror(); break;
    case 1: rail(); break;
    case 2: sea(); break;
    case 3: meadow(); break;
    case 4: tea(); mirror(); break;
    case 5: snow(); break;
    case 6: orbit(); mirror(); dawnBridge(); break;
  }
}
#include "main.h"
