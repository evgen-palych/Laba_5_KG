#version 410 core
out vec4 FragColor;

uniform vec3 objectColor;

void main() {
    // В данной работе просто красим модель в заданный цвет
    FragColor = vec4(objectColor, 1.0);
}