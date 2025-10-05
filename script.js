 <header>
        <div class="header-container">
            <div class="logo-container">
                <div class="logo">BC</div>
                <img src="" alt="Logotipo" class="logo-custom" id="customLogo">
                <div class="business-name" id="businessName"></div>
            </div>
            <nav>
                <ul>
                    <li><a href="#home">Início</a></li>
                    <li><a href="#booking">Agendar</a></li>
                    <li><a href="#social">Redes Sociais</a></li>
                    <li><a href="#contact">Contato</a></li>
                </ul>
            </nav>
            <!-- Botão invisível para acesso administrativo -->
            <button class="admin-access" id="adminAccess" title="Acesso Administrativo"></button>
        </div>
    </header>

    <!-- Banner - DINÂMICO -->
    <section class="banner" id="home">
        <div class="banner-content">
            <h1 id="bannerTitle"></h1>
            <p id="bannerDescription"></p>
            <a href="#booking" class="cta-button">Agendar Horário</a>
        </div>
    </section>

    <!-- Booking Section -->
    <section class="booking-section" id="booking">
        <h2 class="section-title">🅐︎🅖︎🅔︎Ⓝ︎Ⓓ︎Ⓔ︎</h2>
        <div class="booking-container">
            <!-- Carousel - DINÂMICO -->
            <div class="carousel-container" id="serviceCarouselContainer">
                <div class="carousel" id="serviceCarousel">
                    <!-- Slides serão carregados dinamicamente -->
                </div>
                
                <div class="carousel-controls">
                    <button class="carousel-btn" id="prevBtn"><i class="fas fa-chevron-left"></i></button>
                    <button class="carousel-btn" id="nextBtn"><i class="fas fa-chevron-right"></i></button>
                </div>
                
                <div class="carousel-indicators" id="carouselIndicators">
                    <!-- Indicators serão carregados dinamicamente -->
                </div>
            </div>
            
            <!-- Booking Form -->
            <form class="booking-form" id="bookingForm">
                <div class="form-group">
                    <label for="fullName">Nome Completo *</label>
                    <input type="text" id="fullName" name="fullName" required>
                </div>
                
                <div class="form-group">
                    <label for="date">Data *</label>
                    <input type="date" id="date" name="date" required>
                </div>
                
                <!-- SELEÇÃO DE PROFISSIONAL - ESTILO DROPDOWN -->
                <div class="form-group full-width professional-selection">
                    <label for="professional">Escolha seu Profissional *</label>
                    <div class="professional-select">
                        <div class="professional-select-trigger" id="professionalTrigger">
                            <span id="professionalPlaceholder">Selecione um profissional</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="professional-options" id="professionalOptions">
                            <!-- Opções de profissionais serão carregadas dinamicamente -->
                        </div>
                    </div>
                    <input type="hidden" id="selectedProfessional" name="selectedProfessional" required>
                </div>
                
                <!-- SELEÇÃO DE HORÁRIO DINÂMICA -->
                <div class="form-group full-width time-selection" id="timeSelection" style="display: none;">
                    <label for="time">Escolha o Horário *</label>
                    <div class="time-options" id="timeOptions">
                        <!-- Horários serão carregados dinamicamente -->
                    </div>
                </div>
                
                <div class="form-group full-width">
                    <div class="services-selection">
                        <div class="services-title">Serviços Adicionais</div>
                        <div class="services-grid" id="servicesGrid">
                            <!-- Serviços serão carregados dinamicamente -->
                        </div>
                    </div>
                </div>
                
                <div class="total-section">
                    <div class="total-label">Total:</div>
                    <div class="total-value" id="totalValue">R$ 0,00</div>
                </div>
                
                <button type="submit" class="book-button">Agendar Agora</button>
            </form>
        </div>
    </section>

    <!-- Seção: Redes Sociais - SÓ APARECE SE CONFIGURADO -->
    <section class="social-section" id="social">
        <h2 class="section-title">Ⓝ︎Ⓞ︎Ⓢ︎-🅢︎🅘︎🅖︎🅐︎</h2>
        <div class="social-container" id="socialContainer">
            <!-- Redes sociais serão carregadas dinamicamente -->
        </div>
    </section>

    <!-- Confirmation Modal -->
    <div class="modal" id="confirmationModal">
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">Confirmar Agendamento</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <p class="modal-text">Seu agendamento foi realizado com sucesso! Escolha como deseja proceder:</p>
                
                <div class="payment-options">
                    <div class="payment-option" id="paymentOption">
                        <div class="payment-icon">
                            <i class="fas fa-credit-card"></i>
                        </div>
                        <div class="payment-info">
                            <div class="payment-title">Fazer Pagamento Online</div>
                            <div class="payment-desc">🟢Pague agora e garanta seu horário</div>
                        </div>
                    </div>
                    
                    <div class="payment-option" id="receiptOption">
                        <div class="payment-icon">
                            <i class="fas fa-receipt"></i>
                        </div>
                        <div class="payment-info">
                            <div class="payment-title">Apresentar Comprovante</div>
                            <div class="payment-desc">🔴Sua agenda só será valida com o comprovante confirmado</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-btn cancel">Cancelar</button>
                <button class="modal-btn confirm" id="confirmBtn">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Footer - DINÂMICO -->
    <footer id="contact">
        <div class="footer-container">
            <div class="footer-section">
                <h3 id="footerBusinessName"></h3>
                <p id="footerDescription"></p>
            </div>
            
            <div class="footer-section">
                <h3>Contato</h3>
                <p id="footerEmail"></p>
                <p id="footerPhone"></p>
                <p id="footerWhatsApp"></p>
            </div>
            
            <div class="footer-section">
                <h3>Endereço</h3>
                <p id="footerAddress"></p>
                <p id="footerCity"></p>
                <p id="footerCEP"></p>
            </div>
            
            <div class="footer-section">
                <h3>Informações</h3>
                <p id="footerCNPJ"></p>
                <p>Horário de Funcionamento:</p>
                <p id="footerSchedule"></p>
            </div>
        </div>
        
        <div class="copyright">
            <p>&copy; 2023. Este conteudo foi desenvolvido por "Elias-Sena" Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Painel de Configuração -->
    <div class="config-panel" id="configPanel">
        <div class="config-container">
            <div class="config-header">
                <h1 class="config-title">CONFIGURAÇÃO DA BARBEARIA</h1>
                <p class="config-subtitle">Painel de controle para gerenciamento das configurações</p>
            </div>
            
            <div class="config-menu">
                <button class="config-menu-button" onclick="openConfigPanel('default-panel')">1 Configuração padrão</button>
                <button class="config-menu-button" onclick="openConfigPanel('foot-panel')">2 Configuração rodapé</button>
                <button class="config-menu-button" onclick="openConfigPanel('scheduling-panel')">3 Configuração agendamento</button>
                <button class="config-menu-button" onclick="openConfigPanel('social-panel')">4 Redes Sociais</button>
                <button class="config-menu-button" onclick="openConfigPanel('professionals-panel')">5 Profissionais</button>
                <button class="config-menu-button" onclick="openConfigPanel('security-panel')">6 Configuração segurança</button>
                <button class="config-menu-button" onclick="openConfigPanel('leads-panel')">7 Agendados<span class="config-new-lead-badge" id="new-leads-count">0</span></button>
                <button class="config-menu-button" id="closeConfigPanel">Sair do Painel</button>
            </div>
        </div>
    </div>
    
    <!-- Painel de Configuração Padrão -->
    <div class="config-floating-panel" id="default-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração Padrão</h2>
                <button class="config-back-button" onclick="closeConfigPanel('default-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="store-name">Nome da Loja</label>
                <input type="text" id="store-name" class="config-input" placeholder="Ex: Barbearia do Zé">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="banner-title">Título do Banner</label>
                <input type="text" id="banner-title" class="config-input" placeholder="Ex: Estilo e Tradição em Cada Corte">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="banner-description">Descrição do Banner</label>
                <input type="text" id="banner-description" class="config-input" placeholder="Ex: Mais de 20 anos de experiência">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="whatsapp">WhatsApp</label>
                <input type="text" id="whatsapp" class="config-input" placeholder="Ex: (11) 99999-9999">
            </div>
            
            <!-- NOVO CAMPO: Link do Checkout -->
            <div class="config-form-group">
                <label class="config-label" for="checkout-link">Link do Checkout</label>
                <input type="url" id="checkout-link" class="config-input" placeholder="https://exemplo.com/checkout">
                <small style="color: #666; font-size: 0.85rem;">Link para página de pagamento online</small>
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Banner da Loja</label>
                <div class="config-upload-area" id="banner-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload da imagem do Banner</p>
                    <input type="file" id="banner-upload" accept="image/*" style="display: none;">
                </div>
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Logotipo</label>
                <div class="config-upload-area" id="logo-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload da imagem do Logotipo</p>
                    <input type="file" id="logo-upload" accept="image/*" style="display: none;">
                </div>
            </div>
            
            <button class="config-submit-button" onclick="saveDefaultSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Rodapé -->
    <div class="config-floating-panel" id="foot-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Rodapé</h2>
                <button class="config-back-button" onclick="closeConfigPanel('foot-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="gmail">Gmail</label>
                <input type="email" id="gmail" class="config-input" placeholder="Ex: contato@barbearia.com">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="contact">Contato</label>
                <input type="text" id="contact" class="config-input" placeholder="Ex: (11) 3333-3333">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="cnpj">CNPJ</label>
                <input type="text" id="cnpj" class="config-input" placeholder="Ex: 12.345.678/0001-90">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="address">Endereço</label>
                <textarea id="address" class="config-textarea" placeholder="Ex: Rua das Flores, 123 - Centro - São Paulo/SP"></textarea>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="optional-message">Mensagem Opcional</label>
                <textarea id="optional-message" class="config-textarea" placeholder="Mensagem opcional para o rodapé..."></textarea>
            </div>
            
            <button class="config-submit-button" onclick="saveFooterSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Agendamento - ATUALIZADO COM OPÇÕES PERSONALIZADAS -->
    <div class="config-floating-panel" id="scheduling-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Agendamento</h2>
                <button class="config-back-button" onclick="closeConfigPanel('scheduling-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Upload de Imagens dos Serviços</label>
                <div class="config-upload-area" id="multi-image-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload de imagens dos serviços</p>
                    <input type="file" id="multi-image-upload" accept="image/*" multiple style="display: none;">
                </div>
                
                <div class="config-multi-upload-area" id="uploaded-images-container">
                    <!-- Imagens carregadas aparecerão aqui -->
                </div>
            </div>
            
            <!-- Configuração dos Serviços -->
            <div class="config-service-config-section">
                <h3 style="margin-bottom: 15px; color: var(--accent);">Configuração dos Serviços</h3>
                
                <div class="config-form-group">
                    <label class="config-label">Selecione a imagem para configurar:</label>
                    <div class="config-image-selection" id="config-image-selection">
                        <!-- Miniaturas das imagens serão adicionadas aqui -->
                    </div>
                </div>
                
                <div class="config-form-group">
                    <label class="config-label" for="service-name">Nome do Serviço</label>
                    <input type="text" id="service-name" class="config-input" placeholder="Ex: Corte de Cabelo">
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div class="config-form-group">
                        <label class="config-label" for="service-price">Preço (R$)</label>
                        <input type="number" id="service-price" class="config-input" step="0.01" placeholder="Ex: 25.00">
                    </div>
                    <div class="config-form-group">
                        <label class="config-label" for="service-duration">Tempo de Duração (minutos)</label>
                        <input type="number" id="service-duration" class="config-input" placeholder="Ex: 30">
                    </div>
                </div>
                
                <div class="config-form-group">
                    <label class="config-label" for="service-description">Descrição do Serviço</label>
                    <textarea id="service-description" class="config-textarea" placeholder="Descreva o serviço..."></textarea>
                </div>
                
                <button class="config-submit-button" onclick="saveServiceConfig()">Salvar Configuração do Serviço</button>
            </div>
            
            <h3 style="margin: 20px 0 10px; color: var(--accent);">Serviços Adicionais</h3>
            
            <div class="config-checkbox-group">
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-barba">
                    <label for="config-barba">Barba</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-barba-desenho">
                    <label for="config-barba-desenho">Barba com Desenho</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-sobrancelha">
                    <label for="config-sobrancelha">Sobrancelha</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-sobrancelha-desenho">
                    <label for="config-sobrancelha-desenho">Sobrancelha com Desenho</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-luzes">
                    <label for="config-luzes">Luzes</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-pigmentacao">
                    <label for="config-pigmentacao">Pigmentação</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-relaxamento">
                    <label for="config-relaxamento">Relaxamento</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-hidratacao">
                    <label for="config-hidratacao">Hidratação</label>
                </div>
            </div>

            <!-- NOVA SEÇÃO: OPÇÕES PERSONALIZADAS -->
            <div class="custom-options-container">
                <div class="custom-options-header">
                    <h3 style="color: var(--accent); margin: 0;">Opções Personalizadas</h3>
                    <button type="button" class="add-custom-option" onclick="addCustomOption()">
                        <i class="fas fa-plus"></i> Adicionar Opção
                    </button>
                </div>
                
                <div id="custom-options-list">
                    <!-- Opções personalizadas serão adicionadas aqui -->
                </div>
            </div>
            
            <button class="config-submit-button" onclick="saveServicesConfiguration()">Confirmar Configuração</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Redes Sociais -->
    <div class="config-floating-panel" id="social-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Redes Sociais</h2>
                <button class="config-back-button" onclick="closeConfigPanel('social-panel')">Voltar</button>
            </div>
            
            <div class="social-config-container" id="socialConfigContainer">
                <!-- Itens de redes sociais serão adicionados dinamicamente -->
            </div>
            
            <button class="add-social-button" onclick="addSocialItem()">
                <i class="fas fa-plus"></i> Adicionar Rede Social
            </button>
            
            <button class="config-submit-button" onclick="saveSocialSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Profissionais -->
    <div class="config-floating-panel" id="professionals-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Profissionais</h2>
                <button class="config-back-button" onclick="closeConfigPanel('professionals-panel')">Voltar</button>
            </div>
            
            <div class="professionals-config-container" id="professionalsConfigContainer">
                <!-- Itens de profissionais serão adicionados dinamicamente -->
            </div>
            
            <!-- Configuração de Horários dos Profissionais -->
            <div class="time-config-section">
                <h3 style="margin-bottom: 15px; color: var(--accent);">Configuração de Horários</h3>
                
                <div class="config-form-group">
                    <label class="config-label">Selecione o profissional para configurar horários:</label>
                    <select class="config-select" id="professional-time-select">
                        <option value="">Selecione um profissional</option>
                    </select>
                </div>
                
                <div class="config-form-group">
                    <label class="config-label">Horários Disponíveis:</label>
                    <div class="time-slots-container" id="timeSlotsContainer">
                        <!-- Horários serão carregados dinamicamente -->
                    </div>
                    
                    <div class="add-time-slot">
                        <input type="time" id="new-time-slot" class="config-input">
                        <button type="button" onclick="addTimeSlot()">Adicionar Horário</button>
                    </div>
                </div>
                
                <button class="config-submit-button" onclick="saveProfessionalTimes()">Salvar Horários</button>
            </div>
            
            <button class="add-professional-button" onclick="addProfessionalItem()">
                <i class="fas fa-plus"></i> Adicionar Profissional
            </button>
            
            <button class="config-submit-button" onclick="saveProfessionalsSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Segurança -->
    <div class="config-floating-panel" id="security-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Segurança</h2>
                <button class="config-back-button" onclick="closeConfigPanel('security-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="old-password">Senha Atual</label>
                <input type="password" id="old-password" class="config-input" placeholder="Digite sua senha atual">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="new-password">Nova Senha</label>
                <input type="password" id="new-password" class="config-input" placeholder="Digite a nova senha">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="repeat-password">Repetir Nova Senha</label>
                <input type="password" id="repeat-password" class="config-input" placeholder="Repita a nova senha">
            </div>
            
            <button class="config-submit-button" onclick="changePassword()">Alterar Senha</button>
        </div>
    </div>
    
    <!-- Painel de Leads -->
    <div class="config-floating-panel" id="leads-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Leads - Agendamentos</h2>
                <button class="config-back-button" onclick="closeConfigPanel('leads-panel')">Voltar</button>
            </div>
            
            <div class="config-leads-list" id="config-leads-list">
                <!-- Leads serão adicionados dinamicamente aqui -->
            </div>
        </div>
    </div>
    
    <div class="config-notification" id="configNotification">Operação realizada com sucesso!</div>

    <script>
        // =============================================
        // VARIÁVEIS GLOBAIS PARA ARMAZENAR CONFIGURAÇÕES
        // =============================================
        
        let configData = {
            // Configurações padrão - INICIALMENTE VAZIAS
            storeName: "",
            bannerTitle: "",
            bannerDescription: "",
            whatsapp: "",
            checkoutLink: "", // NOVO CAMPO: Link do checkout
            bannerImage: "",
            logoImage: "",
            
            // Configurações de rodapé - INICIALMENTE VAZIAS
            email: "",
            phone: "",
            cnpj: "",
            address: "",
            optionalMessage: "",
            
            // Serviços configurados - INICIALMENTE VAZIOS
            services: [],
            
            // Serviços adicionais - TODOS DESABILITADOS INICIALMENTE
            additionalServices: [
                { id: 1, name: "Barba", price: 25.00, enabled: false },
                { id: 2, name: "Barba com Desenho", price: 35.00, enabled: false },
                { id: 3, name: "Sobrancelha", price: 15.00, enabled: false },
                { id: 4, name: "Sobrancelha com Desenho", price: 25.00, enabled: false },
                { id: 5, name: "Luzes", price: 80.00, enabled: false },
                { id: 6, name: "Pigmentação", price: 120.00, enabled: false },
                { id: 7, name: "Relaxamento", price: 60.00, enabled: false },
                { id: 8, name: "Hidratação", price: 40.00, enabled: false }
            ],
            
            // NOVO: Opções personalizadas
            customOptions: [],
            
            // Redes Sociais - INICIALMENTE VAZIAS
            socialNetworks: [],
            
            // Profissionais - INICIALMENTE VAZIOS
            professionals: [],
            
            // Leads/Agendamentos
            leads: []
        };

        // =============================================
        // INICIALIZAÇÃO DO SISTEMA
        // =============================================
        
        document.addEventListener('DOMContentLoaded', function() {
            initializeBarbearia();
            initializeConfigPanel();
            loadConfigurations();
        });

        function initializeBarbearia() {
            const carousel = document.getElementById('serviceCarousel');
            const indicators = document.getElementById('carouselIndicators');
            const servicesGrid = document.getElementById('servicesGrid');
            const professionalOptions = document.getElementById('professionalOptions');
            const socialContainer = document.getElementById('socialContainer');
            const socialSection = document.getElementById('social');
            const serviceCarouselContainer = document.getElementById('serviceCarouselContainer');
            
            // Limpa conteúdo existente
            carousel.innerHTML = '';
            indicators.innerHTML = '';
            servicesGrid.innerHTML = '';
            professionalOptions.innerHTML = '';
            socialContainer.innerHTML = '';
            
            // 1. CARREGAMENTO CONDICIONAL DO CARROSSEL - SÓ APARECE SE HOUVER SERVIÇOS CONFIGURADOS
            if (configData.services.length > 0) {
                serviceCarouselContainer.style.display = 'block';
                
                configData.services.forEach((service, index) => {
                    // Criar slide do carrossel
                    const slide = document.createElement('div');
                    slide.className = 'carousel-slide';
                    slide.innerHTML = `
                        <img src="${service.image}" alt="${service.name}" class="service-image">
                        <div class="service-info">
                            <div class="service-name">${service.name}</div>
                            <div class="service-details">
                                <div class="service-price">R$ ${service.price.toFixed(2)}</div>
                                <div class="service-time"><i class="far fa-clock"></i> ${service.duration}</div>
                            </div>
                        </div>
                    `;
                    carousel.appendChild(slide);
                    
                    // Criar indicador
                    const indicator = document.createElement('div');
                    indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
                    indicator.dataset.index = index;
                    indicator.addEventListener('click', () => goToSlide(index));
                    indicators.appendChild(indicator);
                });
            } else {
                // Se não há serviços configurados, esconde o carrossel
                serviceCarouselContainer.style.display = 'none';
            }
            
            // 2. CARREGAMENTO DE SERVIÇOS ADICIONAIS (APENAS OS HABILITADOS)
            configData.additionalServices.forEach(service => {
                if (service.enabled) {
                    const serviceOption = createServiceOption(service);
                    servicesGrid.appendChild(serviceOption);
                }
            });
            
            // 3. CARREGAMENTO DE OPÇÕES PERSONALIZADAS (APENAS AS HABILITADAS)
            if (configData.customOptions && configData.customOptions.length > 0) {
                configData.customOptions.forEach(option => {
                    if (option.enabled) {
                        const customOption = createServiceOption(option);
                        servicesGrid.appendChild(customOption);
                    }
                });
            }
            
            // CARREGAMENTO DE PROFISSIONAIS (APENAS OS HABILITADOS)
            if (configData.professionals.length > 0) {
                configData.professionals.forEach(professional => {
                    if (professional.enabled) {
                        // Adiciona ao dropdown
                        const professionalOption = document.createElement('div');
                        professionalOption.className = 'professional-option';
                        professionalOption.dataset.id = professional.id;
                        professionalOption.innerHTML = `
                            <img src="${professional.image}" alt="${professional.name}" class="professional-image">
                            <div class="professional-name">${professional.name}</div>
                        `;
                        professionalOptions.appendChild(professionalOption);
                        
                        // Adiciona evento de seleção
                        professionalOption.addEventListener('click', function() {
                            // Remove seleção de todos os profissionais
                            document.querySelectorAll('.professional-option').forEach(opt => {
                                opt.classList.remove('selected');
                            });
                            
                            // Adiciona seleção ao profissional clicado
                            this.classList.add('selected');
                            
                            // Atualiza o trigger
                            document.getElementById('professionalPlaceholder').textContent = this.querySelector('.professional-name').textContent;
                            
                            // Atualiza o campo hidden
                            document.getElementById('selectedProfessional').value = this.dataset.id;
                            
                            // Fecha o dropdown
                            document.getElementById('professionalOptions').classList.remove('active');
                            document.getElementById('professionalTrigger').classList.remove('active');
                            
                            // Mostra a seleção de horários para este profissional
                            updateTimeOptions(this.dataset.id);
                        });
                    }
                });
            } else {
                // Se não há profissionais, mostra mensagem
                professionalOptions.innerHTML = '<div class="professional-option" style="justify-content: center; color: #666;">Nenhum profissional configurado</div>';
            }
            
            // CARREGAMENTO DE REDES SOCIAIS (APENAS AS HABILITADAS) - SÓ APARECE SE HOUVER CONFIGURADO
            let hasEnabledSocial = false;
            if (configData.socialNetworks.length > 0) {
                configData.socialNetworks.forEach(social => {
                    if (social.enabled) {
                        hasEnabledSocial = true;
                        const socialItem = document.createElement('a');
                        socialItem.className = 'social-item';
                        socialItem.href = social.url;
                        socialItem.target = "_blank";
                        socialItem.innerHTML = `
                            <div class="social-icon">
                                <img src="${social.image}" alt="${social.name}">
                            </div>
                            <div class="social-name">${social.name}</div>
                        `;
                        socialContainer.appendChild(socialItem);
                    }
                });
            }
            
            // Mostra ou oculta a seção de redes sociais
            if (hasEnabledSocial) {
                socialSection.style.display = 'block';
            } else {
                socialSection.style.display = 'none';
            }
            
            // Atualiza banner e footer com configurações
            updatePublicPage();
            
            // Configuração do carrossel
            let currentSlide = 0;
            const totalSlides = configData.services.length;
            
            function goToSlide(slideIndex) {
                if (totalSlides === 0) return;
                
                if (slideIndex < 0) slideIndex = totalSlides - 1;
                if (slideIndex >= totalSlides) slideIndex = 0;
                
                currentSlide = slideIndex;
                carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                const indicators = document.querySelectorAll('.indicator');
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentSlide);
                });
                
                // Atualiza o total quando muda de slide
                updateTotal();
            }
            
            document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
            document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
            
            // Configurar data mínima para hoje
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('date').min = today;
            
            // Evento para verificar horários ocupados quando a data mudar
            document.getElementById('date').addEventListener('change', function() {
                const professionalId = document.getElementById('selectedProfessional').value;
                if (professionalId) {
                    updateTimeOptions(professionalId);
                }
            });
            
            // Eventos para o dropdown de profissionais
            const professionalTrigger = document.getElementById('professionalTrigger');
            const professionalOptionsElement = document.getElementById('professionalOptions');
            
            professionalTrigger.addEventListener('click', function() {
                professionalOptionsElement.classList.toggle('active');
                this.classList.toggle('active');
            });
            
            // Fecha o dropdown quando clicar fora
            document.addEventListener('click', function(event) {
                if (!event.target.closest('.professional-select')) {
                    professionalOptionsElement.classList.remove('active');
                    professionalTrigger.classList.remove('active');
                }
            });
            
            // Modal functionality
            initializeModal();
        }

        // FUNÇÃO AUXILIAR: Criar opção de serviço (reutilizável)
        function createServiceOption(service) {
            const serviceOption = document.createElement('div');
            serviceOption.className = 'service-option';
            serviceOption.innerHTML = `
                <input type="checkbox" id="service-${service.id}" name="services" value="${service.price}" data-name="${service.name}">
                <label for="service-${service.id}">${service.name}</label>
                <div class="service-option-price">R$ ${service.price.toFixed(2)}</div>
            `;
            
            // Adiciona evento para efeito visual
            const checkbox = serviceOption.querySelector('input');
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    serviceOption.classList.add('selected');
                } else {
                    serviceOption.classList.remove('selected');
                }
                updateTotal();
            });
            
            return serviceOption;
        }

        // FUNÇÃO: Atualizar opções de horário baseado no profissional selecionado
        function updateTimeOptions(professionalId) {
            const timeSelection = document.getElementById('timeSelection');
            const timeOptions = document.getElementById('timeOptions');
            
            // Limpa opções anteriores
            timeOptions.innerHTML = '';
            
            // Encontra o profissional selecionado
            const professional = configData.professionals.find(p => p.id === professionalId);
            
            if (professional && professional.availableTimes && professional.availableTimes.length > 0) {
                // Mostra a seção de horários
                timeSelection.style.display = 'flex';
                
                // Obtém a data selecionada
                const selectedDate = document.getElementById('date').value;
                
                // Filtra horários já ocupados para esta data
                const occupiedTimes = configData.leads
                    .filter(lead => lead.serviceDate === selectedDate && lead.professionalId === professionalId)
                    .map(lead => lead.serviceTime);
                
                // Cria opções de horário
                professional.availableTimes.forEach(time => {
                    const isOccupied = occupiedTimes.includes(time);
                    
                    const timeOption = document.createElement('div');
                    timeOption.className = `time-option ${isOccupied ? 'unavailable' : ''}`;
                    timeOption.textContent = time;
                    
                    if (!isOccupied) {
                        timeOption.addEventListener('click', function() {
                            // Remove seleção de todos os horários
                            document.querySelectorAll('.time-option').forEach(opt => {
                                if (!opt.classList.contains('unavailable')) {
                                    opt.classList.remove('selected');
                                }
                            });
                            
                            // Adiciona seleção ao horário clicado
                            this.classList.add('selected');
                        });
                    }
                    
                    timeOptions.appendChild(timeOption);
                });
            } else {
                // Esconde a seção se não há horários disponíveis
                timeSelection.style.display = 'none';
            }
        }

        // FUNÇÃO: Inicializar modal de confirmação - CORRIGIDA
        function initializeModal() {
            const modal = document.getElementById('confirmationModal');
            const closeModalBtn = document.querySelector('.close-modal');
            const cancelBtn = document.querySelector('.modal-btn.cancel');
            const confirmBtn = document.getElementById('confirmBtn');
            const paymentOption = document.getElementById('paymentOption');
            const receiptOption = document.getElementById('receiptOption');
            let selectedOption = null;
            
            paymentOption.addEventListener('click', function() {
                paymentOption.classList.add('selected');
                receiptOption.classList.remove('selected');
                selectedOption = 'payment';
            });
            
            receiptOption.addEventListener('click', function() {
                receiptOption.classList.add('selected');
                paymentOption.classList.remove('selected');
                selectedOption = 'receipt';
            });
            
            const bookingForm = document.getElementById('bookingForm');
            bookingForm.addEventListener('submit', function(event) {
                event.preventDefault();
                
                const fullName = document.getElementById('fullName').value;
                const date = document.getElementById('date').value;
                const timeElement = document.querySelector('.time-option.selected');
                const professionalId = document.getElementById('selectedProfessional').value;
                
                // VALIDAÇÃO COMPLETA
                if (!fullName) {
                    alert('Por favor, informe seu nome completo.');
                    return;
                }
                
                if (!date) {
                    alert('Por favor, selecione uma data.');
                    return;
                }
                
                if (!professionalId) {
                    alert('Por favor, selecione um profissional.');
                    return;
                }
                
                if (!timeElement) {
                    alert('Por favor, selecione um horário disponível.');
                    return;
                }
                
                const timeValue = timeElement.textContent;
                
                // CORREÇÃO: Verifica se há conflito de horário antes de salvar
                const hasConflict = configData.leads.some(lead => {
                    return lead.serviceDate === date && lead.serviceTime === timeValue && lead.professionalId === professionalId;
                });
                
                // CORREÇÃO: REMOVIDA A MENSAGEM DE ALERTA SOBRE HORÁRIO OCUPADO
                // A interface já mostra claramente quais horários estão disponíveis
                if (hasConflict) {
                    // Não faz nada, pois a interface já impede a seleção de horários ocupados
                    return;
                }
                
                // Salva o lead ANTES de abrir o modal
                saveLead(fullName, date, timeValue, professionalId);
                
                modal.style.display = 'flex';
                selectedOption = null;
                paymentOption.classList.remove('selected');
                receiptOption.classList.remove('selected');
            });
            
            function closeModal() {
                modal.style.display = 'none';
            }
            
            closeModalBtn.addEventListener('click', closeModal);
            cancelBtn.addEventListener('click', closeModal);
            
            // FUNÇÃO CONFIRMAR CORRIGIDA
            confirmBtn.addEventListener('click', function() {
                if (!selectedOption) {
                    alert('Por favor, selecione uma opção de pagamento.');
                    return;
                }
                
                if (selectedOption === 'payment') {
                    // CORREÇÃO: Usa o link do checkout configurado
                    if (configData.checkoutLink) {
                        window.location.href = configData.checkoutLink;
                    } else {
                        alert('Redirecionando para pagamento...');
                        // window.location.href = 'https://exemplo.com/checkout';
                    }
                } else {
                    alert('Agendamento confirmado! Apresente o comprovante no dia do serviço.');
                }
                
                closeModal();
                
                // Limpa o formulário
                document.getElementById('bookingForm').reset();
                updateTotal();
                
                // Reseta o placeholder do profissional
                document.getElementById('professionalPlaceholder').textContent = 'Selecione um profissional';
                document.getElementById('selectedProfessional').value = '';
                
                // Esconde a seleção de horários
                document.getElementById('timeSelection').style.display = 'none';
                
                // Remove seleção de todos os serviços
                document.querySelectorAll('.service-option').forEach(option => {
                    option.classList.remove('selected');
                    option.querySelector('input').checked = false;
                });
            });
            
            window.addEventListener('click', function(event) {
                if (event.target === modal) {
                    closeModal();
                }
            });
        }

        function updateTotal() {
            let total = 0;
            
            // Adiciona o preço do serviço principal (do carrossel) - SE EXISTIR
            if (configData.services.length > 0) {
                const currentSlide = getCurrentSlide();
                if (currentSlide >= 0 && currentSlide < configData.services.length) {
                    total += configData.services[currentSlide].price;
                }
            }
            
            // Adiciona serviços adicionais selecionados
            const checkboxes = document.querySelectorAll('input[name="services"]:checked');
            checkboxes.forEach(checkbox => {
                total += parseFloat(checkbox.value);
            });
            
            document.getElementById('totalValue').textContent = `R$ ${total.toFixed(2)}`;
        }

        function getCurrentSlide() {
            const activeIndicator = document.querySelector('.indicator.active');
            if (activeIndicator) {
                return parseInt(activeIndicator.dataset.index);
            }
            return 0;
        }

        function updatePublicPage() {
            // Atualiza nome da loja no header - SÓ SE CONFIGURADO
            if (configData.storeName) {
                document.getElementById('businessName').textContent = configData.storeName;
            } else {
                document.getElementById('businessName').textContent = "";
            }
            
            // Atualiza banner - SÓ SE CONFIGURADO
            if (configData.bannerTitle) {
                document.getElementById('bannerTitle').textContent = configData.bannerTitle;
            } else {
                document.getElementById('bannerTitle').textContent = "";
            }
            
            if (configData.bannerDescription) {
                document.getElementById('bannerDescription').textContent = configData.bannerDescription;
            } else {
                document.getElementById('bannerDescription').textContent = "";
            }
            
            if (configData.bannerImage) {
                document.querySelector('.banner').style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${configData.bannerImage}')`;
            } else {
                document.querySelector('.banner').style.backgroundImage = `linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)`;
            }
            
            // Atualiza logo - SÓ SE CONFIGURADO
            if (configData.logoImage) {
                document.getElementById('customLogo').src = configData.logoImage;
                document.getElementById('customLogo').style.display = 'block';
                document.querySelector('.logo').style.display = 'none';
            } else {
                document.getElementById('customLogo').style.display = 'none';
                document.querySelector('.logo').style.display = 'flex';
            }
            
            // Atualiza footer - SÓ SE CONFIGURADO
            if (configData.storeName) {
                document.getElementById('footerBusinessName').textContent = configData.storeName;
            } else {
                document.getElementById('footerBusinessName').textContent = "";
            }
            
            if (configData.email) {
                document.getElementById('footerEmail').textContent = `Email: ${configData.email}`;
            } else {
                document.getElementById('footerEmail').textContent = "";
            }
            
            if (configData.phone) {
                document.getElementById('footerPhone').textContent = `Telefone: ${configData.phone}`;
            } else {
                document.getElementById('footerPhone').textContent = "";
            }
            
            if (configData.whatsapp) {
                document.getElementById('footerWhatsApp').textContent = `WhatsApp: ${configData.whatsapp}`;
            } else {
                document.getElementById('footerWhatsApp').textContent = "";
            }
            
            if (configData.address) {
                const addressParts = configData.address.split(',');
                document.getElementById('footerAddress').textContent = addressParts[0] || configData.address;
                if (addressParts[1]) document.getElementById('footerCity').textContent = addressParts[1];
                if (addressParts[2]) document.getElementById('footerCEP').textContent = addressParts[2];
            } else {
                document.getElementById('footerAddress').textContent = "";
                document.getElementById('footerCity').textContent = "";
                document.getElementById('footerCEP').textContent = "";
            }
            
            if (configData.cnpj) {
                document.getElementById('footerCNPJ').textContent = `CNPJ: ${configData.cnpj}`;
            } else {
                document.getElementById('footerCNPJ').textContent = "";
            }
        }

        // =============================================
        // CÓDIGO DO PAINEL DE CONFIGURAÇÃO (MANTIDO ORIGINAL)
        // =============================================
        
        function initializeConfigPanel() {
            // Botão ADM invisível
            document.getElementById('adminAccess').addEventListener('click', function() {
                const password = prompt('Digite a senha de administrador:');
                if (password === 'ADM') {
                    document.getElementById('configPanel').style.display = 'flex';
                    loadConfigToForm();
                } else {
                    alert('Senha incorreta!');
                }
            });
            
            document.getElementById('closeConfigPanel').addEventListener('click', function() {
                document.getElementById('configPanel').style.display = 'none';
            });
            
            // Configura upload de imagens
            setupImageUploads();
        }

        function openConfigPanel(panelId) {
            document.getElementById(panelId).style.display = 'flex';
            if (panelId === 'scheduling-panel') {
                initializeServicesConfig();
            }
            if (panelId === 'social-panel') {
                initializeSocialConfig();
            }
            if (panelId === 'professionals-panel') {
                initializeProfessionalsConfig();
            }
            if (panelId === 'leads-panel') {
                updateLeadsList();
            }
        }

        function closeConfigPanel(panelId) {
            document.getElementById(panelId).style.display = 'none';
        }

        function loadConfigToForm() {
            // Carrega dados para o formulário de configuração
            document.getElementById('store-name').value = configData.storeName;
            document.getElementById('banner-title').value = configData.bannerTitle;
            document.getElementById('banner-description').value = configData.bannerDescription;
            document.getElementById('whatsapp').value = configData.whatsapp;
            document.getElementById('checkout-link').value = configData.checkoutLink; // NOVO CAMPO
            document.getElementById('gmail').value = configData.email;
            document.getElementById('contact').value = configData.phone;
            document.getElementById('cnpj').value = configData.cnpj;
            document.getElementById('address').value = configData.address;
            document.getElementById('optional-message').value = configData.optionalMessage;
            
            // Carrega checkboxes de serviços adicionais
            document.getElementById('config-barba').checked = configData.additionalServices[0].enabled;
            document.getElementById('config-barba-desenho').checked = configData.additionalServices[1].enabled;
            document.getElementById('config-sobrancelha').checked = configData.additionalServices[2].enabled;
            document.getElementById('config-sobrancelha-desenho').checked = configData.additionalServices[3].enabled;
            document.getElementById('config-luzes').checked = configData.additionalServices[4].enabled;
            document.getElementById('config-pigmentacao').checked = configData.additionalServices[5].enabled;
            document.getElementById('config-relaxamento').checked = configData.additionalServices[6].enabled;
            document.getElementById('config-hidratacao').checked = configData.additionalServices[7].enabled;
        }

        function saveDefaultSettings() {
            // Salva configurações padrão
            configData.storeName = document.getElementById('store-name').value;
            configData.bannerTitle = document.getElementById('banner-title').value;
            configData.bannerDescription = document.getElementById('banner-description').value;
            configData.whatsapp = document.getElementById('whatsapp').value;
            configData.checkoutLink = document.getElementById('checkout-link').value; // NOVO CAMPO
            
            // Atualiza a página pública imediatamente
            updatePublicPage();
            saveConfigurations();
            
            showConfigNotification('Configurações padrão salvas com sucesso!');
            setTimeout(() => closeConfigPanel('default-panel'), 1000);
        }

        function saveFooterSettings() {
            // Salva configurações de rodapé
            configData.email = document.getElementById('gmail').value;
            configData.phone = document.getElementById('contact').value;
            configData.cnpj = document.getElementById('cnpj').value;
            configData.address = document.getElementById('address').value;
            configData.optionalMessage = document.getElementById('optional-message').value;
            
            // Atualiza a página pública imediatamente
            updatePublicPage();
            saveConfigurations();
            
            showConfigNotification('Configurações de rodapé salvas com sucesso!');
            setTimeout(() => closeConfigPanel('foot-panel'), 1000);
        }

        // =============================================
        // FUNÇÕES DE OPÇÕES PERSONALIZADAS (MANTIDAS ORIGINAIS)
        // =============================================

        function initializeServicesConfig() {
            // Inicializa com as imagens já carregadas
            updateServiceImageSelection();
            
            // Inicializa opções personalizadas
            initializeCustomOptions();
        }

        function initializeCustomOptions() {
            const container = document.getElementById('custom-options-list');
            container.innerHTML = '';
            
            if (configData.customOptions && configData.customOptions.length > 0) {
                configData.customOptions.forEach((option, index) => {
                    const optionElement = createCustomOptionElement(option, index);
                    container.appendChild(optionElement);
                });
            }
        }

        function createCustomOptionElement(option, index) {
            const optionElement = document.createElement('div');
            optionElement.className = 'custom-option-item';
            optionElement.innerHTML = `
                <div class="custom-option-inputs">
                    <input type="text" class="config-input custom-option-name" placeholder="Nome da opção" value="${option.name || ''}">
                    <input type="number" class="config-input custom-option-price" placeholder="Preço" step="0.01" value="${option.price || ''}">
                    <div class="config-toggle-item">
                        <input type="checkbox" id="custom-enabled-${index}" class="custom-option-enabled" ${option.enabled ? 'checked' : ''}>
                        <label for="custom-enabled-${index}">Ativo</label>
                    </div>
                </div>
                <button type="button" class="remove-custom-option" onclick="removeCustomOption(${index})">×</button>
            `;
            
            return optionElement;
        }

        function addCustomOption() {
            if (!configData.customOptions) {
                configData.customOptions = [];
            }
            
            const newOption = {
                id: 'custom-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
                name: '',
                price: 0,
                enabled: true
            };
            
            configData.customOptions.push(newOption);
            initializeCustomOptions();
        }

        function removeCustomOption(index) {
            if (configData.customOptions && configData.customOptions.length > index) {
                configData.customOptions.splice(index, 1);
                initializeCustomOptions();
            }
        }

        function saveServicesConfiguration() {
            // Salva serviços adicionais
            configData.additionalServices[0].enabled = document.getElementById('config-barba').checked;
            configData.additionalServices[1].enabled = document.getElementById('config-barba-desenho').checked;
            configData.additionalServices[2].enabled = document.getElementById('config-sobrancelha').checked;
            configData.additionalServices[3].enabled = document.getElementById('config-sobrancelha-desenho').checked;
            configData.additionalServices[4].enabled = document.getElementById('config-luzes').checked;
            configData.additionalServices[5].enabled = document.getElementById('config-pigmentacao').checked;
            configData.additionalServices[6].enabled = document.getElementById('config-relaxamento').checked;
            configData.additionalServices[7].enabled = document.getElementById('config-hidratacao').checked;
            
            // Salva opções personalizadas
            if (configData.customOptions) {
                const customOptionItems = document.querySelectorAll('.custom-option-item');
                customOptionItems.forEach((item, index) => {
                    const name = item.querySelector('.custom-option-name').value;
                    const price = parseFloat(item.querySelector('.custom-option-price').value) || 0;
                    const enabled = item.querySelector('.custom-option-enabled').checked;
                    
                    if (configData.customOptions[index]) {
                        configData.customOptions[index].name = name;
                        configData.customOptions[index].price = price;
                        configData.customOptions[index].enabled = enabled;
                    }
                });
            }
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configuração de agendamento salva com sucesso!');
            setTimeout(() => closeConfigPanel('scheduling-panel'), 1000);
        }

        function showConfigNotification(message) {
            const notification = document.getElementById('configNotification');
            notification.textContent = message;
            notification.style.display = 'block';
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }

        // =============================================
        // FUNÇÕES DE UPLOAD DE IMAGENS E SERVIÇOS (MANTIDAS ORIGINAIS)
        // =============================================
        
        let uploadedServiceImages = [];
        let selectedServiceImageId = null;

        function setupImageUploads() {
            // Configura upload do banner
            const bannerUpload = document.getElementById('banner-upload');
            const bannerUploadArea = document.getElementById('banner-upload-area');
            
            bannerUploadArea.addEventListener('click', function() {
                bannerUpload.click();
            });
            
            bannerUpload.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        configData.bannerImage = e.target.result;
                        bannerUploadArea.innerHTML = `
                            <div class="config-upload-icon">✅</div>
                            <p class="config-upload-text">Banner carregado com sucesso!</p>
                            <img src="${e.target.result}" style="max-width: 100px; max-height: 100px; margin-top: 10px; border-radius: 5px;">
                        `;
                        updatePublicPage();
                        saveConfigurations();
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            // Configura upload do logo
            const logoUpload = document.getElementById('logo-upload');
            const logoUploadArea = document.getElementById('logo-upload-area');
            
            logoUploadArea.addEventListener('click', function() {
                logoUpload.click();
            });
            
            logoUpload.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        configData.logoImage = e.target.result;
                        logoUploadArea.innerHTML = `
                            <div class="config-upload-icon">✅</div>
                            <p class="config-upload-text">Logotipo carregado com sucesso!</p>
                            <img src="${e.target.result}" style="max-width: 100px; max-height: 100px; margin-top: 10px; border-radius: 5px;">
                        `;
                        updatePublicPage();
                        saveConfigurations();
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            // Configura upload de múltiplas imagens para serviços
            const multiImageUpload = document.getElementById('multi-image-upload');
            const multiImageUploadArea = document.getElementById('multi-image-upload-area');
            
            multiImageUploadArea.addEventListener('click', function() {
                multiImageUpload.click();
            });
            
            multiImageUpload.addEventListener('change', function(e) {
                if (this.files && this.files.length > 0) {
                    for (let i = 0; i < this.files.length; i++) {
                        const file = this.files[i];
                        const reader = new FileReader();
                        
                        reader.onload = function(e) {
                            const imageId = 'service-image-' + Date.now() + '-' + i;
                            uploadedServiceImages.push({
                                id: imageId,
                                src: e.target.result,
                                name: 'Novo Serviço',
                                price: 0,
                                duration: '30 min',
                                description: ''
                            });
                            
                            // Adiciona a imagem ao container
                            const uploadedImagesContainer = document.getElementById('uploaded-images-container');
                            const imageElement = document.createElement('div');
                            imageElement.className = 'config-uploaded-image';
                            imageElement.innerHTML = `
                                <img src="${e.target.result}" alt="Serviço">
                                <button class="config-remove-image" onclick="removeServiceImage('${imageId}')">×</button>
                            `;
                            uploadedImagesContainer.appendChild(imageElement);
                            
                            // Atualiza a seleção de imagens
                            updateServiceImageSelection();
                            
                            // Seleciona automaticamente a primeira imagem
                            if (uploadedServiceImages.length === 1) {
                                selectServiceImage(imageId);
                            }
                        };
                        reader.readAsDataURL(file);
                    }
                    
                    // Limpa o input para permitir novos uploads
                    this.value = '';
                }
            });
        }

        function updateServiceImageSelection() {
            const imageSelection = document.getElementById('config-image-selection');
            imageSelection.innerHTML = '';
            
            uploadedServiceImages.forEach(img => {
                const thumbnail = document.createElement('img');
                thumbnail.className = 'config-image-thumbnail';
                if (img.id === selectedServiceImageId) {
                    thumbnail.classList.add('selected');
                }
                thumbnail.src = img.src;
                thumbnail.alt = img.name;
                thumbnail.onclick = () => selectServiceImage(img.id);
                
                imageSelection.appendChild(thumbnail);
            });
        }

        function selectServiceImage(imageId) {
            selectedServiceImageId = imageId;
            updateServiceImageSelection();
            
            // Preenche os campos com os dados da imagem selecionada
            const image = uploadedServiceImages.find(img => img.id === imageId);
            if (image) {
                document.getElementById('service-name').value = image.name;
                document.getElementById('service-price').value = image.price;
                document.getElementById('service-duration').value = image.duration.replace(' min', '');
                document.getElementById('service-description').value = image.description;
            }
        }

        function removeServiceImage(imageId) {
            // Remove a imagem do array
            uploadedServiceImages = uploadedServiceImages.filter(img => img.id !== imageId);
            
            // Remove o elemento do DOM
            const imageElements = document.querySelectorAll('.config-uploaded-image');
            imageElements.forEach(element => {
                if (element.querySelector(`button[onclick="removeServiceImage('${imageId}')"]`)) {
                    element.remove();
                }
            });
            
            // Atualiza a seleção de imagens
            updateServiceImageSelection();
            
            // Se a imagem removida era a selecionada, seleciona a primeira disponível
            if (selectedServiceImageId === imageId) {
                if (uploadedServiceImages.length > 0) {
                    selectServiceImage(uploadedServiceImages[0].id);
                } else {
                    // Limpa os campos se não houver imagens
                    clearServiceConfig();
                    selectedServiceImageId = null;
                }
            }
        }

        function saveServiceConfig() {
            if (!selectedServiceImageId) {
                showConfigNotification('Selecione uma imagem primeiro', 'error');
                return;
            }
            
            const name = document.getElementById('service-name').value;
            const price = parseFloat(document.getElementById('service-price').value);
            const duration = document.getElementById('service-duration').value;
            const description = document.getElementById('service-description').value;
            
            if (!name || isNaN(price) || !duration) {
                showConfigNotification('Preencha nome, preço e duração do serviço', 'error');
                return;
            }
            
            // Atualiza os dados da imagem
            const imageIndex = uploadedServiceImages.findIndex(img => img.id === selectedServiceImageId);
            if (imageIndex !== -1) {
                uploadedServiceImages[imageIndex].name = name;
                uploadedServiceImages[imageIndex].price = price;
                uploadedServiceImages[imageIndex].duration = duration + ' min';
                uploadedServiceImages[imageIndex].description = description;
            }
            
            // Atualiza os serviços no configData
            configData.services = uploadedServiceImages.map(img => ({
                id: img.id,
                name: img.name,
                price: img.price,
                duration: img.duration,
                description: img.description,
                image: img.src
            }));
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configuração do serviço salva com sucesso!');
        }

        function clearServiceConfig() {
            document.getElementById('service-name').value = '';
            document.getElementById('service-price').value = '';
            document.getElementById('service-duration').value = '';
            document.getElementById('service-description').value = '';
        }

        // =============================================
        // FUNÇÕES DE REDES SOCIAIS (MANTIDAS ORIGINAIS)
        // =============================================
        
        function initializeSocialConfig() {
            const container = document.getElementById('socialConfigContainer');
            container.innerHTML = '';
            
            configData.socialNetworks.forEach((social, index) => {
                const socialItem = createSocialItem(social, index);
                container.appendChild(socialItem);
            });
        }
        
        function createSocialItem(social, index) {
            const socialItem = document.createElement('div');
            socialItem.className = 'social-config-item';
            socialItem.innerHTML = `
                <div class="social-config-preview">
                    ${social.image ? `<img src="${social.image}" alt="${social.name}">` : '<i class="fas fa-share-alt"></i>'}
                </div>
                <div class="social-config-inputs">
                    <input type="text" class="config-input social-name" placeholder="Nome da rede social" value="${social.name || ''}">
                    <input type="url" class="config-input social-url" placeholder="URL da rede social" value="${social.url || ''}">
                    <div class="config-toggle-item">
                        <input type="checkbox" id="social-enabled-${index}" class="social-enabled" ${social.enabled ? 'checked' : ''}>
                        <label for="social-enabled-${index}">Ativo</label>
                    </div>
                </div>
                <div class="social-config-actions">
                    <button class="config-upload-area social-upload" style="padding: 8px 12px; margin: 0;">Upload</button>
                    <button class="config-delete-button" onclick="removeSocialItem(${index})">Remover</button>
                </div>
                <input type="file" class="social-image-upload" accept="image/*" style="display: none;">
            `;
            
            // Configura o upload de imagem
            const uploadBtn = socialItem.querySelector('.social-upload');
            const fileInput = socialItem.querySelector('.social-image-upload');
            
            uploadBtn.addEventListener('click', function() {
                fileInput.click();
            });
            
            fileInput.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        social.image = e.target.result;
                        const preview = socialItem.querySelector('.social-config-preview');
                        preview.innerHTML = `<img src="${e.target.result}" alt="${social.name}">`;
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            return socialItem;
        }
        
        function addSocialItem() {
            const newSocial = {
                id: 'social-' + Date.now(),
                name: '',
                url: '',
                image: '',
                enabled: true
            };
            
            configData.socialNetworks.push(newSocial);
            initializeSocialConfig();
        }
        
        function removeSocialItem(index) {
            configData.socialNetworks.splice(index, 1);
            initializeSocialConfig();
        }
        
        function saveSocialSettings() {
            // Atualiza os dados das redes sociais
            const socialItems = document.querySelectorAll('.social-config-item');
            socialItems.forEach((item, index) => {
                const name = item.querySelector('.social-name').value;
                const url = item.querySelector('.social-url').value;
                const enabled = item.querySelector('.social-enabled').checked;
                
                configData.socialNetworks[index].name = name;
                configData.socialNetworks[index].url = url;
                configData.socialNetworks[index].enabled = enabled;
            });
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configurações de redes sociais salvas com sucesso!');
            setTimeout(() => closeConfigPanel('social-panel'), 1000);
        }

        // =============================================
        // FUNÇÕES DE PROFISSIONAIS (MANTIDAS ORIGINAIS)
        // =============================================
        
        function initializeProfessionalsConfig() {
            const container = document.getElementById('professionalsConfigContainer');
            container.innerHTML = '';
            
            configData.professionals.forEach((professional, index) => {
                const professionalItem = createProfessionalItem(professional, index);
                container.appendChild(professionalItem);
            });
            
            // Inicializa a seleção de profissionais para configuração de horários
            updateProfessionalTimeSelect();
        }
        
        function createProfessionalItem(professional, index) {
            const professionalItem = document.createElement('div');
            professionalItem.className = 'professional-config-item';
            professionalItem.innerHTML = `
                <div class="professional-config-preview">
                    ${professional.image ? `<img src="${professional.image}" alt="${professional.name}">` : '<i class="fas fa-user"></i>'}
                </div>
                <div class="professional-config-inputs">
                    <input type="text" class="config-input professional-name" placeholder="Nome do profissional" value="${professional.name || ''}">
                    <div class="config-toggle-item">
                        <input type="checkbox" id="professional-enabled-${index}" class="professional-enabled" ${professional.enabled ? 'checked' : ''}>
                        <label for="professional-enabled-${index}">Ativo</label>
                    </div>
                </div>
                <div class="professional-config-actions">
                    <button class="config-upload-area professional-upload" style="padding: 8px 12px; margin: 0;">Upload</button>
                    <button class="config-delete-button" onclick="removeProfessionalItem(${index})">Remover</button>
                </div>
                <input type="file" class="professional-image-upload" accept="image/*" style="display: none;">
            `;
            
            // Configura o upload de imagem
            const uploadBtn = professionalItem.querySelector('.professional-upload');
            const fileInput = professionalItem.querySelector('.professional-image-upload');
            
            uploadBtn.addEventListener('click', function() {
                fileInput.click();
            });
            
            fileInput.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        professional.image = e.target.result;
                        const preview = professionalItem.querySelector('.professional-config-preview');
                        preview.innerHTML = `<img src="${e.target.result}" alt="${professional.name}">`;
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            return professionalItem;
        }
        
        function addProfessionalItem() {
            const newProfessional = {
                id: 'professional-' + Date.now(),
                name: '',
                image: '',
                enabled: true,
                availableTimes: []
            };
            
            configData.professionals.push(newProfessional);
            initializeProfessionalsConfig();
        }
        
        function removeProfessionalItem(index) {
            configData.professionals.splice(index, 1);
            initializeProfessionalsConfig();
        }
        
        function saveProfessionalsSettings() {
            // Atualiza os dados dos profissionais
            const professionalItems = document.querySelectorAll('.professional-config-item');
            professionalItems.forEach((item, index) => {
                const name = item.querySelector('.professional-name').value;
                const enabled = item.querySelector('.professional-enabled').checked;
                
                configData.professionals[index].name = name;
                configData.professionals[index].enabled = enabled;
            });
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configurações de profissionais salvas com sucesso!');
            setTimeout(() => closeConfigPanel('professionals-panel'), 1000);
        }

        // =============================================
        // FUNÇÕES: CONFIGURAÇÃO DE HORÁRIOS DOS PROFISSIONAIS (MANTIDAS ORIGINAIS)
        // =============================================
        
        function updateProfessionalTimeSelect() {
            const select = document.getElementById('professional-time-select');
            select.innerHTML = '<option value="">Selecione um profissional</option>';
            
            configData.professionals.forEach(professional => {
                const option = document.createElement('option');
                option.value = professional.id;
                option.textContent = professional.name;
                select.appendChild(option);
            });
            
            // Adiciona evento para carregar horários quando selecionar um profissional
            select.addEventListener('change', function() {
                loadProfessionalTimes(this.value);
            });
        }
        
        function loadProfessionalTimes(professionalId) {
            const timeSlotsContainer = document.getElementById('timeSlotsContainer');
            timeSlotsContainer.innerHTML = '';
            
            if (!professionalId) return;
            
            const professional = configData.professionals.find(p => p.id === professionalId);
            if (!professional) return;
            
            // Garante que o array de horários existe
            if (!professional.availableTimes) {
                professional.availableTimes = [];
            }
            
            // Cria checkboxes para cada horário
            professional.availableTimes.forEach(time => {
                const timeSlot = document.createElement('div');
                timeSlot.className = 'time-slot';
                timeSlot.innerHTML = `
                    <input type="checkbox" id="time-${professionalId}-${time}" checked>
                    <label for="time-${professionalId}-${time}">${time}</label>
                `;
                
                // Adiciona evento para remover horário
                timeSlot.addEventListener('click', function(e) {
                    if (e.target.type !== 'checkbox') {
                        const checkbox = this.querySelector('input[type="checkbox"]');
                        checkbox.checked = !checkbox.checked;
                        
                        if (!checkbox.checked) {
                            // Remove o horário da lista
                            professional.availableTimes = professional.availableTimes.filter(t => t !== time);
                            this.remove();
                        }
                    }
                });
                
                timeSlotsContainer.appendChild(timeSlot);
            });
        }
        
        function addTimeSlot() {
            const professionalSelect = document.getElementById('professional-time-select');
            const newTimeInput = document.getElementById('new-time-slot');
            
            const professionalId = professionalSelect.value;
            const newTime = newTimeInput.value;
            
            if (!professionalId) {
                showConfigNotification('Selecione um profissional primeiro', 'error');
                return;
            }
            
            if (!newTime) {
                showConfigNotification('Digite um horário válido', 'error');
                return;
            }
            
            const professional = configData.professionals.find(p => p.id === professionalId);
            if (!professional) return;
            
            // Garante que o array de horários existe
            if (!professional.availableTimes) {
                professional.availableTimes = [];
            }
            
            // Verifica se o horário já existe
            if (professional.availableTimes.includes(newTime)) {
                showConfigNotification('Este horário já está configurado', 'error');
                return;
            }
            
            // Adiciona o novo horário
            professional.availableTimes.push(newTime);
            professional.availableTimes.sort(); // Ordena os horários
            
            // Recarrega a lista de horários
            loadProfessionalTimes(professionalId);
            
            // Limpa o campo de entrada
            newTimeInput.value = '';
            
            showConfigNotification('Horário adicionado com sucesso!');
        }
        
        function saveProfessionalTimes() {
            const professionalSelect = document.getElementById('professional-time-select');
            const professionalId = professionalSelect.value;
            
            if (!professionalId) {
                showConfigNotification('Selecione um profissional primeiro', 'error');
                return;
            }
            
            // Os horários já foram atualizados automaticamente nas funções anteriores
            saveConfigurations();
            
            showConfigNotification('Horários do profissional salvos com sucesso!');
        }

        // =============================================
        // FUNÇÕES DE LEADS/AGENDAMENTOS (MANTIDAS ORIGINAIS)
        // =============================================
        
        function saveLead(fullName, date, time, professionalId) {
            const selectedServices = [];
            const checkboxes = document.querySelectorAll('input[name="services"]:checked');
            
            checkboxes.forEach(checkbox => {
                const serviceId = checkbox.id.replace('service-', '');
                const serviceName = checkbox.getAttribute('data-name') || 'Serviço Personalizado';
                
                // Verifica se é um serviço adicional padrão
                const standardService = configData.additionalServices.find(s => s.id.toString() === serviceId);
                if (standardService) {
                    selectedServices.push(standardService.name);
                } else {
                    // É uma opção personalizada
                    const customOption = configData.customOptions.find(o => o.id === serviceId);
                    if (customOption) {
                        selectedServices.push(customOption.name);
                    } else {
                        selectedServices.push(serviceName);
                    }
                }
            });
            
            // Adiciona o serviço principal (se houver carrossel)
            if (configData.services.length > 0) {
                const currentSlide = getCurrentSlide();
                if (currentSlide >= 0 && currentSlide < configData.services.length) {
                    selectedServices.unshift(configData.services[currentSlide].name);
                }
            }
            
            // Obtém o nome do profissional
            const professional = configData.professionals.find(p => p.id === professionalId);
            const professionalName = professional ? professional.name : 'Não especificado';
            
            const lead = {
                id: Date.now(),
                clientName: fullName,
                serviceDate: date,
                serviceTime: time,
                professionalId: professionalId,
                professional: professionalName,
                selectedServices: selectedServices,
                total: document.getElementById('totalValue').textContent,
                timestamp: new Date().toLocaleString('pt-BR')
            };
            
            configData.leads.push(lead);
            saveConfigurations();
            
            // Atualiza contador de novos leads
            updateLeadsBadge();
        }

        function updateLeadsList() {
            const leadsList = document.getElementById('config-leads-list');
            leadsList.innerHTML = '';
            
            if (configData.leads.length === 0) {
                leadsList.innerHTML = '<p style="text-align: center; color: #666;">Nenhum agendamento encontrado.</p>';
                return;
            }
            
            // Ordena leads por data (mais recentes primeiro)
            const sortedLeads = [...configData.leads].sort((a, b) => b.id - a.id);
            
            sortedLeads.forEach(lead => {
                const leadItem = document.createElement('div');
                leadItem.className = 'config-lead-item';
                leadItem.innerHTML = `
                    <div class="config-lead-info">
                        <h4>${lead.clientName}</h4>
                        <p><strong>Profissional:</strong> ${lead.professional}</p>
                        <p><strong>Data:</strong> ${formatDate(lead.serviceDate)}</p>
                        <p><strong>Horário:</strong> ${lead.serviceTime}</p>
                        <p><strong>Serviços:</strong> ${lead.selectedServices.join(', ') || 'Nenhum serviço'}</p>
                        <p><strong>Total:</strong> ${lead.total}</p>
                        <p><strong>Agendado em:</strong> ${lead.timestamp}</p>
                    </div>
                    <button class="config-delete-button" onclick="deleteLead(${lead.id})">Excluir</button>
                `;
                
                leadsList.appendChild(leadItem);
            });
        }

        function deleteLead(leadId) {
            configData.leads = configData.leads.filter(lead => lead.id !== leadId);
            saveConfigurations();
            updateLeadsList();
            showConfigNotification('Agendamento excluído com sucesso!');
        }

        function updateLeadsBadge() {
            const badge = document.getElementById('new-leads-count');
            badge.textContent = configData.leads.length;
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('pt-BR');
        }

        // =============================================
        // FUNÇÕES DE PERSISTÊNCIA (LOCALSTORAGE) (MANTIDAS ORIGINAIS)
        // =============================================
        
        function loadConfigurations() {
            const savedConfig = localStorage.getItem('barbeariaConfig');
            if (savedConfig) {
                const parsedConfig = JSON.parse(savedConfig);
                // Mescla as configurações salvas com as padrão
                configData = { ...configData, ...parsedConfig };
                
                // Carrega as imagens de serviços
                if (parsedConfig.services) {
                    uploadedServiceImages = parsedConfig.services.map(service => ({
                        id: service.id,
                        src: service.image,
                        name: service.name,
                        price: service.price,
                        duration: service.duration,
                        description: service.description || ''
                    }));
                }
            }
            initializeBarbearia();
            updateLeadsBadge();
        }

        function saveConfigurations() {
            localStorage.setItem('barbeariaConfig', JSON.stringify(configData));
        }

        // =============================================
        // OUTRAS FUNÇÕES DO PAINEL (MANTIDAS ORIGINAIS)
        // =============================================
        
        function changePassword() {
            const oldPassword = document.getElementById('old-password').value;
            const newPassword = document.getElementById('new-password').value;
            const repeatPassword = document.getElementById('repeat-password').value;
            
            if (!oldPassword || !newPassword || !repeatPassword) {
                showConfigNotification('Por favor, preencha todos os campos', 'error');
                return;
            }
            
            if (newPassword !== repeatPassword) {
                showConfigNotification('As senhas não coincidem', 'error');
                return;
            }
            
            showConfigNotification('Senha alterada com sucesso!');
            setTimeout(() => closeConfigPanel('security-panel'), 1000);
        }

        // Fecha painéis ao clicar fora
        window.addEventListener('click', function(event) {
            const panels = document.querySelectorAll('.config-floating-panel');
            panels.forEach(panel => {
                if (event.target === panel) {
                    panel.style.display = 'none';
                }
            });
            
            const mainPanel = document.getElementById('configPanel');
            if (event.target === mainPanel) {
                mainPanel.style.display = 'none';
            }
        });

        // Adiciona event listeners para checkboxes de serviços
        document.addEventListener('change', function(e) {
            if (e.target.name === 'services') {
                updateTotal();
            }
        });
    </script>
</body>
</html>