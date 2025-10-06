// JavaScript para el formulario del Club de Ciencias

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroForm');
    const colorInput = document.getElementById('color');
    const colorText = document.getElementById('colorText');
    const successMessage = document.getElementById('successMessage');
    const resumenDatos = document.getElementById('resumenDatos');

    // Actualizar texto del color
    colorInput.addEventListener('input', function() {
        colorText.textContent = this.value;
        colorText.style.color = this.value;
    });

    // Validar formulario al enviar
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Resetear mensajes de error
        resetErrors();
        
        // Validar campos
        let isValid = true;
        
        // Validar nombre
        const nombre = document.getElementById('nombre').value.trim();
        if (nombre === '') {
            showError('errorNombre');
            isValid = false;
        }
        
        // Validar grado
        const grado = document.getElementById('grado').value;
        if (grado === '') {
            showError('errorGrado');
            isValid = false;
        }
        
        // Validar ciencias
        const ciencias = document.querySelectorAll('input[name="ciencia"]:checked');
        if (ciencias.length === 0) {
            showError('errorCiencia');
            isValid = false;
        }
        
        // Validar mensaje
        const mensaje = document.getElementById('mensaje').value.trim();
        if (mensaje === '') {
            showError('errorMensaje');
            isValid = false;
        }
        
        // Si todo es válido, mostrar éxito
        if (isValid) {
            mostrarResumen(nombre, grado, ciencias, colorInput.value, mensaje);
            successMessage.style.display = 'block';
            
            // Efecto de confeti
            lanzarConfeti();
            
            // Scroll al mensaje de éxito
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }
    });

    function showError(errorId) {
        document.getElementById(errorId).style.display = 'block';
    }

    function resetErrors() {
        const errors = document.querySelectorAll('.error');
        errors.forEach(error => {
            error.style.display = 'none';
        });
        successMessage.style.display = 'none';
    }

    function mostrarResumen(nombre, grado, ciencias, color, mensaje) {
        const cienciasTexto = Array.from(ciencias).map(cb => {
            const labels = {
                'biologia': '🌱 Biología',
                'quimica': '🧪 Química', 
                'fisica': '⚡ Física',
                'astronomia': '🌟 Astronomía',
                'geologia': '🪨 Geología'
            };
            return labels[cb.value];
        }).join(', ');

        resumenDatos.innerHTML = `
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Grado:</strong> ${grado}</p>
            <p><strong>Ciencias favoritas:</strong> ${cienciasTexto}</p>
            <p><strong>Color favorito:</strong> <span style="color:${color}">${color}</span></p>
            <p><strong>Mensaje:</strong> "${mensaje}"</p>
        `;
    }

    // Validación en tiempo real
    document.querySelectorAll('input, select, textarea').forEach(element => {
        element.addEventListener('input', function() {
            const errorId = 'error' + this.name.charAt(0).toUpperCase() + this.name.slice(1);
            if (document.getElementById(errorId)) {
                document.getElementById(errorId).style.display = 'none';
            }
        });
    });

    // Efecto de confeti
    function lanzarConfeti() {
        const colores = ['#4a6fc7', '#6a4c93', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'];
        const confetiCount = 150;
        
        for (let i = 0; i < confetiCount; i++) {
            setTimeout(() => {
                const confeti = document.createElement('div');
                confeti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colores[Math.floor(Math.random() * colores.length)]};
                    top: -10px;
                    left: ${Math.random() * 100}vw;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                    animation: confeti-caida ${Math.random() * 3 + 2}s linear forwards;
                    z-index: 1000;
                    pointer-events: none;
                `;
                
                document.body.appendChild(confeti);
                
                // Remover el confeti después de que caiga
                setTimeout(() => {
                    confeti.remove();
                }, 5000);
            }, i * 20);
        }
        
        // Añadir la animación CSS para el confeti si no existe
        if (!document.querySelector('#confetti-styles')) {
            const style = document.createElement('style');
            style.id = 'confetti-styles';
            style.textContent = `
                @keyframes confeti-caida {
                    0% { 
                        transform: translateY(0) rotate(0deg); 
                        opacity: 1;
                    }
                    100% { 
                        transform: translateY(100vh) rotate(${Math.random() * 360}deg); 
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Efectos especiales para checkboxes
    document.querySelectorAll('.checkbox-option').forEach(option => {
        option.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
});