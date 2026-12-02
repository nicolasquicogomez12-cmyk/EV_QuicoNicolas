import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from "firebase/firestore";
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from "../firebase/firebase";

// Import the functions you need from the SDKs you need


export default function signup() {
  const router=useRouter();
  const [nombres, setNombres] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail]=useState<string>("");
  const [password, setPassword]=useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
   
  const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      alert("Completa todos los campos..");
      return;
    }
    setLoading(true);

    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      try {
        await setDoc(doc(db, "usuarios", user.uid), {
          nombres: nombres.trim(),
          celular: celular.trim(),
          email: email.trim(),
        });
      } catch {
        alert("Tu cuentaa se guardo, peor nos epudo guardar el perfil");
        return;
      }
      alert("Cuenta creada correctamente");
    } catch (error) {
      alert(error instanceof Error ? error.message : "No se pudo crear la cuenta");
    } finally {
      setLoading(false);
    }
  }

 
 return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
      <Text style={{fontSize:24,fontWeight:'bold'}}>REGISTRATE AHORA</Text>
      </View>  

      <View style={styles.loginContainer}>

        <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Nombres:</Text>
        <TextInput
        placeholder='Coloca tus Nombres'
        style={styles.emailInput}
        keyboardType='default'
        onChangeText={setNombres}
        value = {nombres}
        >
        </TextInput>
      </View> 

      <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Celular:</Text>
        <TextInput
        placeholder='Coloca tus Celular'
        style={styles.emailInput}
        keyboardType='phone-pad'
        onChangeText={setCelular}
        value = {celular}
        >
        </TextInput>
      </View> 


        <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Email:</Text>
        <TextInput
        placeholder='Coloca tu Correo Electronico'
        style={styles.emailInput}
        keyboardType='email-address'
        onChangeText={(text)=>setEmail(text)}
        value = {email}
        >
        </TextInput>
      </View> 
        <View style={styles.passwordContainer}>
      <Text style={styles.passwordText}>Contraseña:</Text>
        <TextInput
        placeholder='Coloca tu Contraseña'
        style={styles.passwordInput}
        secureTextEntry={true} 
        onChangeText={(text)=>setPassword(text)}
        value = {password}
        >
        </TextInput>
      </View> 

      <View style={styles.signupGroup}>
        <TouchableOpacity
        style={styles.loginButton}
        onPress={handleSignup}
        disabled={loading}
        >
            <Text style={styles.loginButtonText}>
               {loading ? "Creando Cuenta..." : "Crear Cuenta"}
            </Text>
        </TouchableOpacity>

      </View>

      <View style={styles.signupGroup}>
              <Text style={{color:'purple'}}>Ya tienes Cuenta?....</Text>
              <TouchableOpacity onPress={()=>router.replace("/login")}>
                  <Text style={styles.signup}>
                     INICIAR SESION
                  </Text>
              </TouchableOpacity>
      </View>
   
    

 

      </View>  
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        backgroundColor:"yellow",
        alignItems:"center",
        paddingHorizontal:25,
    },
    loginHeader:{
        marginBottom:25,
    },
    loginContainer:{
        width:"100%",
        maxWidth:420,
        backgroundColor:"skyblue",
        padding:25,borderRadius:20,
        borderWidth:1,
        borderColor:"white",
   
    }, 
    emailContainer:{
        marginBottom:20,
    },
     emailInput:{
        width:'100%',
        minHeight:50,
        backgroundColor:'white',
        borderRadius:10,
        paddingHorizontal:15,
    },
     passwordContainer:{

    },
     passwordInput:{
      marginTop:10,
        width:'100%',
        minHeight:50,
        backgroundColor:'white',
         borderRadius:10,
    },
    emailText:{
      fontSize:18,
      fontWeight:600,
      color:'darkblue',
      marginBottom:10,
    },
     passwordText:{
      fontSize:18,
      fontWeight:600,
      color:'darkblue',
      marginBottom:10,
    },
    loginButton:{
      marginTop:20,
      width:"100%",
      height:50,
      backgroundColor:"blue",
      borderRadius:10,
       justifyContent: "center",
        alignItems:"center",
    },
    loginButtonText:{
      color:"white",
      fontWeight:"bold",
         fontSize:18,
    },
    olvidarContainer:{
      marginTop:20,
      alignItems:"flex-end",
    },
    olvidar:{
      color:"darkblue",
      fontWeight:"bold",
         fontSize:18,
    },
    signupGroup:{
      flexDirection:'row',
      marginTop:10,
      justifyContent: "center",
        alignItems:"center",
    },
    signup:{
      color:"darkblue",
      fontWeight:"bold",
         fontSize:18,
    }


})