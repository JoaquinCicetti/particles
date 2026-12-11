---
title: "Medir con hardware propio, actuar con herramientas simples, conversar con el resto"
description: "Por qué el control ambiental confiable empieza en el sensor, pasa por reglas que corren en el equipo y termina en una capa a la que le puedes hablar."
slug: hardware-propio-datos-y-accion
date: 2026-09-16
lang: es
readingTime: 5
tags: [hardware, sensores, automatizaciones, mcp, control-ambiental]
series: 1/3
---

# Medir con hardware propio, actuar con herramientas simples, conversar con el resto

Una sala de cultivo produce datos todo el día: temperatura, humedad, CO2, humedad del sustrato, el estado de cada salida. La pregunta no es si esos datos existen, sino si puedes confiar en ellos lo suficiente como para dejar que una regla actúe sola a las tres de la mañana. Un cuaderno y un enchufe inteligente no llegan a eso. Un termómetro que redondea tampoco.

Growcast se construyó sobre tres capas, y cada una vale lo que vale la de abajo. Hardware propio que mide. Herramientas primitivas que actúan sobre lo medido, dentro del mismo equipo. Y una capa de abstracción arriba, que se programa o se le habla, y que es confiable justamente porque las dos de abajo son aburridas y deterministas.

## Capa 1: el dato, en crudo

Cada lectura es el último valor real, sin suavizar. La temperatura es 28, no «alrededor de 28». Ese es el punto de partida, y solo se sostiene si el hardware es tuyo y sabes qué mide.

Un dispositivo Growcast (Growcast, Growcast+ o Growcast Industria) lee módulos de sensado y comanda módulos de control. Un módulo de sensado suele reportar varias variables a la vez (temperatura, humedad, CO2, presión, humedad de sustrato, pH, conductividad eléctrica, según el módulo), y hay sondas de sustrato como la TEROS 12 (temperatura, contenido volumétrico de agua y conductividad eléctrica). Los de control exponen salidas: luz, riego, extractor, deshumidificador, lo que conectes.

Todo lo que entra o sale del equipo se representa igual: como una variable con unidad, rango y tipo, analógica o digital. Esa abstracción única es lo que permite que un sensor nuevo se vea, se grafique, se alarme y se automatice el mismo día que se conecta, sin una pantalla a medida.

El registro es automático. Las últimas 24 horas quedan con un dato por minuto; el historial más viejo se guarda como promedios de 15 minutos. No hay carga manual y no hay un «me parece que ayer estaba en 65».

Dos detalles de infraestructura. Cada dispositivo tiene su propio certificado y una política que limita a qué canales puede publicar: el equipo de una organización no puede ver ni escribir el de otra, y eso se aplica en la capa de transporte, no solo en la aplicación. Y cada salida digital puede llevar una característica operativa (potencia nominal, caudal, dosis, intensidad de luz) con la que el sistema aproxima consumo sin medidor: el tiempo encendido por la característica da kWh, litros o moles por metro cuadrado.

## Capa 2: herramientas primitivas que corren en el equipo

Actuar es comunicarse, no apretar un botón. Cuando das una orden desde la app no estás tocando la salida: le estás hablando al dispositivo. La orden viaja, el dispositivo la ejecuta y recién ahí la confirma. En Actividad ves cada acción con su estado, y sabes si realmente llegó.

Las reglas siguen la misma lógica, con una diferencia: viven en el hardware. Una automatización se arma en la nube, se compila a un formato compacto y se envía al dispositivo, que la evalúa en su propio ciclo de control. Si se cae internet, la regla sigue corriendo. Cuando vuelve la conexión, se sincronizan los estados y los eventos. La nube sirve para enviar reglas nuevas y mostrar lo que pasa, no para decidir en cada segundo.

Las alarmas funcionan igual: se evalúan en el equipo, disparan un evento cuando una variable sale de su umbral o de su rango, y ese evento llega por push, Telegram o correo. Suena una vez, con claridad, y queda pendiente hasta que la reconoces. El estado normal es silencio.

Las piezas con las que se escribe una regla son pocas y no esconden nada. Una condición ambiental compara una variable contra un valor, o contra otra variable. Un rango horario es verdadero dentro de una franja y en los días que elijas. Un grupo junta condiciones con Y o con O. Un oscilador pulsa mientras su condición esté activa. Un retardo demora el encendido. Una memoria se queda activa hasta que llega su reset. Un inversor devuelve lo contrario.

Que sean primitivas es una decisión, no una limitación. Un bloque que hace una sola cosa se puede leer, se puede simular y se puede razonar cuando algo sale mal. Y cada regla declara un estado de seguridad: en qué queda la salida si el sensor del que depende deja de reportar. Es la decisión más importante del árbol, porque es la que corre justo cuando algo falló.

El control manual convive con las reglas: si comandas una salida a mano, la automatización vuelve a tomar el control la próxima vez que se cumpla su condición. Si quieres bloquearla, la pausas desde su ficha.

## Capa 3: la capa que se programa o se le habla

Sobre esas dos capas se apoya todo lo demás, y por eso todo lo demás puede permitirse ser flexible.

Los patrones conocidos ya están resueltos como plantillas: un horario, varios horarios, un temporizador cíclico, pulsos, un comparador por variable, uno por rangos, un superciclo, un riego por fases y un riego guiado por sensor de sustrato. Completas un formulario y la plantilla genera el árbol. Las plantillas son transparentes: lo que genera cada una se puede abrir después en el editor avanzado y ver pieza por pieza.

Cuando el caso no entra en ninguna, tienes dos formas de escribir la misma automatización. En el Agente la describes en palabras, mencionando tus variables con @, y la lógica aparece dibujada en el lienzo. En el Editor la armas nodo por nodo. No son dos automatizaciones distintas sino dos vistas de la misma. El Simulador es la tercera pestaña: no crea nada, la prueba contra curvas inventadas antes de mandarla al equipo.

Y hay una capa más afuera. Growcast expone un servidor MCP, el estándar con el que una aplicación le abre sus datos y sus acciones a una IA. Le conectas Claude, ChatGPT o Gemini y trabajas hablándole: lee salas, variables con su valor actual y su historial, lotes, ciclos, tareas y el manual de usuario; escribe tareas, lotes, alarmas y automatizaciones. Trabaja con su propia cuenta y su propio rol, así que en Actividad se distingue qué hizo el asistente y qué hiciste tú. Las acciones sobre hardware van marcadas para que pida confirmación, y requieren un dispositivo conectado.

Con tiempo suficiente, esa capa te deja operar la sala desde una conversación. Sin tiempo, te deja pedir «arma un riego de 10 minutos a las 8» y revisar el árbol que salió.

## Qué significa para el control ambiental

Un ejemplo corto. A las 03:10 el VPD de una sala sube por encima de la banda que definiste. La automatización del humidificador lo ve en el equipo y actúa en segundos, sin esperar a la nube. La alarma dispara un único evento y llega al celular de quien está de guardia. A la mañana, el panel muestra la dinámica de la noche con el momento exacto en que se salió y en que volvió. Y si le preguntas al asistente qué pasó, lee el mismo historial y te lo cuenta.

Nada en esa cadena depende de que alguien haya estado despierto. Depende de que el dato fuera real, de que la regla corriera donde está el sensor, y de que la capa de arriba tuviera algo confiable que leer.

En los dos artículos siguientes entramos en detalle en las dos herramientas que más se usan sobre estas capas: el constructor de automatizaciones avanzadas, con el crop steering como ejemplo completo, y los paneles, con tres perspectivas distintas sobre la misma sala.
