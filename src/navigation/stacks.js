import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RootTabs from './tabs';
import Home from '../screens/home';

// HTML
import IndexHtml from '../screens/html/indexHtml';
import IntroHtml from '../screens/html/introHtml';
import BasicoHtml from '../screens/html/basicoHtml';
import ElementosHtml from '../screens/html/elementosHtml';
import EditoresHtml from '../screens/html/editoresHtml';

// CSS
import IndexCss from '../screens/css/indexCss';
import IntroCss from '../screens/css/introCss';
import SintaxeCss from '../screens/css/sintaxeCss';
import SeletorCss from '../screens/css/seletorCss';

// PHP
import IndexPhp from '../screens/php/indexPhp';
import IntroPhp from '../screens/php/introPhp';
import SintaxePhp from '../screens/php/sintaxePhp';
import VariaveisPhp from '../screens/php/variaveisPhp';
import EchoPrintPhp from '../screens/php/echoPrintPhp';

// C#
import IndexCSharp from '../screens/c_sharp/indexCSharp';
import IntroCSharp from '../screens/c_sharp/introCSharp';
import SintaxeCSharp from '../screens/c_sharp/sintaxeCSharp';
import VariaveisCSharp from '../screens/c_sharp/variaveisCSharp';
import OutputCSharp from '../screens/c_sharp/outputCSharp';

// JS
import IndexJS from '../screens/Javascript/indexJS';
import IntroJS from '../screens/Javascript/introJS';
import VarJS from '../screens/Javascript/varJS';
import ConstJS from '../screens/Javascript/constJS';
import OutputJS from '../screens/Javascript/outputJS';
import SintaxeJS from '../screens/Javascript/sintaxeJS';

const Stack = createNativeStackNavigator();

export default function StackNav() {
  return (
    <Stack.Navigator
      initialRouteName="RootTabs"
      screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RootTabs" component={RootTabs} />

      <Stack.Screen name="home" component={Home} />

      {/* JavaScript */}
      <Stack.Screen name="indexJS" component={IndexJS} />

      <Stack.Screen name="introJS" component={IntroJS} />

      <Stack.Screen name="varJS" component={VarJS} />

      <Stack.Screen name="constJS" component={ConstJS} />

      <Stack.Screen name="outputJS" component={OutputJS} />

      <Stack.Screen name="sintaxeJS" component={SintaxeJS} />

      {/* HTML */}

      <Stack.Screen name="indexHtml" component={IndexHtml} />
      <Stack.Screen name="introHtml" component={IntroHtml} />

      <Stack.Screen name="basicoHtml" component={BasicoHtml} />

      <Stack.Screen name="elementosHtml" component={ElementosHtml} />

      <Stack.Screen name="editoresHtml" component={EditoresHtml} />

      {/* CSS */}

      <Stack.Screen name="indexCss" component={IndexCss} />

      <Stack.Screen name="introCss" component={IntroCss} />

      <Stack.Screen name="sintaxeCss" component={SintaxeCss} />

      <Stack.Screen name="seletorCss" component={SeletorCss} />

      {/* PHP */}

      <Stack.Screen name="indexPhp" component={IndexPhp} />

      <Stack.Screen name="introPhp" component={IntroPhp} />

      <Stack.Screen name="sintaxePhp" component={SintaxePhp} />

      <Stack.Screen name="variaveisPhp" component={VariaveisPhp} />

      <Stack.Screen name="echoPrintPhp" component={EchoPrintPhp} />

      {/* C# */}

      <Stack.Screen name="indexCSharp" component={IndexCSharp} />

      <Stack.Screen name="introCSharp" component={IntroCSharp} />

      <Stack.Screen name="sintaxeCSharp" component={SintaxeCSharp} />

      <Stack.Screen name="variaveisCSharp" component={VariaveisCSharp} />

      <Stack.Screen name="outputCSharp" component={OutputCSharp} />
    </Stack.Navigator>
  );
}
