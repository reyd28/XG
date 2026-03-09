import React, { useState } from 'react';
import { generateImage } from './services/geminiService';
import { Loader2, Download, Terminal, Crosshair, AlertTriangle } from 'lucide-react';

const PROMPTS = [
  {
    id: 'ex1',
    title: 'CONJUNTO GEOMÉTRICO',
    prompt: `Uma imagem de layout de folha de especificações técnicas de produto tático-urbano de alta resolução para a marca "XGANGSTER". O fundo é uma textura de concreto cinza claro. Na parte superior central, o grande logo "XGANGSTER" em vermelho e preto. Abaixo dele, o texto centrado: COLEÇÃO CÁPSULA 'STREET EXCELLENCE' | ED. LIMITADA e MONGAL XGANGSTER. No canto superior direito, uma balaclava de malha canelada vermelha e preta. À esquerda, uma legenda "LOGO DE COR" com três quadrados de cor rotulados: preto (#000000), branco (#FFFFFF), vermelho (#C00000). A área central principal exibe, em pé: um moletom de gola redonda preto com painéis de padrão geométrico linear branco nas mangas e ombros, e o pequeno logo vermelho XGANGSTER no peito; e uma calça de moletom preta combinando com painéis geométricos similares nas pernas. Abaixo, uma grade de quatro painéis de close-up emoldurados: 1. Close-up do tecido com padrão geométrico branco e preto; 2. Close-up da fivela tática com logo XG; 3. Close-up do bolso utilitário preto; 4. Close-up de um puxador de zíper vermelho tático. No canto inferior direito, o logo X Tech Flex. Na parte inferior, uma faixa de texto técnica centrada: CONJUNTO CALÇA E MOLETOM DISPONÍVEL | MOLETOM TECH FLEX PRO | MATERIAL ELÁSTICO E RESPIRÁVEL | DESIGN ERGONÔMICO | BORDADOS DE PRECISÃO | NOVOS ACESSÓRIOS | MADE FOR XGANGSTERS.`
  },
  {
    id: 'ex2',
    title: 'JAQUETA MODULAR BLACKOUT',
    prompt: `Uma imagem de layout de folha de especificações técnicas de produto tático-urbano de alta resolução para a marca "XGANGSTER". O fundo é uma textura de concreto cinza claro. Na parte superior central, o grande logo "XGANGSTER" em vermelho e preto. Abaixo dele, o texto centrado: COLEÇÃO CÁPSULA 'STREET EXCELLENCE' | ED. LIMITADA e MONGAL XGANGSTER. No canto superior direito, uma balaclava de malha canelada preta. À esquerda, o logo X-Mascote com balaclava branca e preta, e uma legenda "PALETA DE CORES" com três quadrados rotulados: preto (#000000), branco (#FFFFFF), vermelho (#C00000). A área central principal exibe: uma jaqueta tática bomber modular totalmente preta com sistema MOLLE no peito e pequeno logo vermelho XG; e ao lado dela, uma visão tática de um colete tático tático sobreposto a um moletom de manga comprida com as mangas e gola pretas flutuando separadamente. Abaixo, uma grade de quatro close-ups emoldurados: 1. Close-up de ventilação a laser e bolso oculto; 2. Close-up do zíper tático selado com puxador vermelho; 3. Close-up da fivela tática magnética com gravação XG; 4. Close-up do material isolante térmico de colmeia. No canto inferior direito, o logo X Tech Flex. Na parte inferior, uma faixa de texto técnica centrada: JAQUETA BOMBER TÁTICA PRO 'BLACKOUT' | CORTA-VENTO E ISOLANTE TÉRMICO | MOLLE & HÍBRIDA 'BLACKOUT HYBRID' | MÓDULO REMOVÍVEL | VENTILAÇÃO A LASER & BUCLES MAGNÉTICOS | MADE FOR XGANGSTERS.`
  },
  {
    id: 'ex3',
    title: 'ACESSÓRIOS TECH FLEX',
    prompt: `Uma imagem de layout de folha de especificações técnicas de produto tático-urbano de alta resolução para a marca "XGANGSTER". O fundo é uma textura de concreto cinza claro. Na parte superior central, o grande logo "XGANGSTER" em vermelho e preto. Abaixo dele, o texto centrado: COLEÇÃO CÁPSULA 'STREET EXCELLENCE' | ED. LIMITADA e MONGAL XGANGSTER. No canto superior direito, uma balaclava de malha canelada vermelha e preta. À esquerda, uma legenda "PALETA DE CORES" com três quadrados rotulados: preto (#000000), branco (#FFFFFF), vermelho (#C00000). A área central principal exibe: uma foto de estúdio de uma camiseta tática de manga curta preta com o logo XGANGSTER bordado em vermelho grande no peito; e ao lado dela, um par de luvas táticas sem dedos pretas com detalhes vermelhos. Abaixo, uma grade de seis painéis de close-up emoldurados: 1. Bordado do logo vermelho XGANGSTER na camiseta; 2. Etiqueta tática tecida XG no pulso da luva; 3. Fivela magnética com gravação XG; 4. Textura do tecido da camiseta com gravação do logo 'X Tech Flex' na nuca; 5. Textura do tecido refletivo geométrico; 6. Zíper tático e painel MOLLE. No canto inferior direito, o logo X Tech Flex. Na parte inferior, uma faixa de texto técnica centrada: ACESSÓRIOS TECH FLEX | CAMISETA TÁTICA E LUVAS | MATERIAL RESISTENTE E RESPIRÁVEL | DESIGN ERGONÔMICO | BORDADOS DE PRECISÃO | NOVOS ACESSÓRIOS | MADE FOR XGANGSTERS.`
  },
  {
    id: 'ai-desk',
    title: 'AI DEVELOPER DESK',
    prompt: `High-resolution photorealistic lifestyle photograph of an AI developer's wooden desk in a modern office with a city view at sunset. On the wooden desk, there is an open laptop displaying code. Next to the laptop, a black coffee mug with the text "NANO BANANA POWER" in white letters. Beside the mug, a small stylized silver banana robot toy with glowing blue LED eyes. Warm, soft sunset lighting. Shallow depth of field, focused on the mug and the robot.`
  },
  {
    id: 'custom',
    title: 'CUSTOM SPEC SHEET',
    prompt: `Uma imagem de layout de folha de especificações técnicas de produto tático-urbano de alta resolução para a marca "XGANGSTER". O fundo é uma textura de concreto cinza claro e limpo. Na parte superior central, o grande logo "XGANGSTER" em estilo script agressivo, vermelho e preto. Abaixo do logo, o texto centrado: COLEÇÃO CÁPSULA 'STREET EXCELLENCE' | ED. LIMITADA e MONGAL XGANGSTER. No canto superior direito, uma representação realista e texturizada de uma balaclava (passamontanha) de malha canelada preta. À esquerda, uma legenda "PALETA DE CORES" com três quadrados de cor sólidos rotulados: um quadrado preto com "#000000", um quadrado branco com "#FFFFFF", e um quadrado vermelho escuro com "#C00000". A área central principal exibe [DESCREVER O(S) PRODUTO(S) PRINCIPAL(IS) AQUI]. Abaixo dos produtos principais, uma grade horizontal de quatro a seis painéis de fotos em close-up emolduradas, mostrando [DESCREVER 4-6 DETALHES TÉCNICOS ESPECÍFICOS AQUI]. No canto inferior direito, o logo e texto X Tech Flex. Na parte inferior, uma faixa de texto de especificações técnicas centrada: [DESCREVER ESPECIFICAÇÕES TÉCNICAS AQUI]. A iluminação é nítida e técnica, de estúdio, com sombras suaves.`
  }
];

export default function App() {
  const [activePromptId, setActivePromptId] = useState(PROMPTS[0].id);
  const [currentPromptText, setCurrentPromptText] = useState(PROMPTS[0].prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectPrompt = (id: string) => {
    const selected = PROMPTS.find(p => p.id === id);
    if (selected) {
      setActivePromptId(id);
      setCurrentPromptText(selected.prompt);
    }
  };

  const handleGenerate = async () => {
    if (!currentPromptText.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const imageUrl = await generateImage(currentPromptText);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Falha ao gerar a imagem. Verifique o console para mais detalhes.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!generatedImage) return;
    
    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `XGANGSTER_SPEC_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback for some browsers if fetch fails
      const a = document.createElement('a');
      a.href = generatedImage;
      a.download = `XGANGSTER_SPEC_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-xg-dark text-xg-light">
      {/* Sidebar */}
      <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-xg-gray bg-xg-black flex flex-col">
        <div className="p-6 border-b border-xg-gray">
          <h1 className="font-display text-4xl tracking-wider">
            <span className="text-xg-red">X</span>
            <span className="text-white">GANGSTER</span>
          </h1>
          <p className="font-mono text-xs text-xg-red mt-1 tracking-widest">
            // DESIGN STUDIO_
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <h2 className="font-mono text-xs text-gray-500 mb-4 uppercase tracking-widest">
            Templates de Produto
          </h2>
          
          {PROMPTS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPrompt(p.id)}
              className={`w-full text-left p-3 border transition-colors ${
                activePromptId === p.id 
                  ? 'border-xg-red bg-xg-red/10 text-white' 
                  : 'border-xg-gray hover:border-gray-500 text-gray-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm">{p.title}</span>
                {activePromptId === p.id && <Crosshair className="w-4 h-4 text-xg-red" />}
              </div>
            </button>
          ))}
        </div>
        
        <div className="hidden p-4 border-t border-xg-gray text-xs font-mono text-gray-600">
          SYS.VER: 1.0.0<br/>
          MODEL: NANO BANANA (GEMINI 2.5 FLASH)
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Panel: Prompt Editor */}
        <div className="h-auto border-b border-xg-gray flex flex-col bg-xg-dark">
          <div className="p-4 border-b border-xg-gray flex justify-between items-center bg-xg-black">
            <div className="flex items-center space-x-2 text-xg-red">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-sm tracking-widest">PROMPT_MASTER.TXT</span>
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-xg-red hover:bg-xg-red-hover text-white font-mono text-sm px-6 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>PROCESSANDO...</span>
                </>
              ) : (
                <span>EXECUTAR GERAÇÃO</span>
              )}
            </button>
          </div>
          <textarea
            value={currentPromptText}
            onChange={(e) => setCurrentPromptText(e.target.value)}
            className="hidden flex-1 w-full bg-transparent text-gray-300 font-mono text-sm p-6 resize-none focus:outline-none focus:ring-1 focus:ring-xg-red/50"
            placeholder="Insira o prompt de design aqui..."
            spellCheck="false"
          />
        </div>

        {/* Bottom Panel: Output */}
        <div className="flex-1 bg-[#0a0a0a] relative flex items-center justify-center p-6 overflow-hidden">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          </div>

          {error && (
            <div className="absolute top-4 left-4 right-4 bg-red-900/50 border border-red-500 text-red-200 p-4 font-mono text-sm flex items-start space-x-3 z-10">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold mb-1">ERRO DE SISTEMA</p>
                <p>{error}</p>
              </div>
            </div>
          )}

          {isGenerating ? (
            <div className="flex flex-col items-center space-y-4 text-xg-red z-10">
              <div className="relative">
                <div className="w-16 h-16 border-2 border-xg-red/20 rounded-full"></div>
                <div className="w-16 h-16 border-2 border-xg-red border-t-transparent rounded-full animate-spin absolute inset-0"></div>
              </div>
              <p className="font-mono text-sm tracking-widest animate-pulse">SINTETIZANDO IMAGEM...</p>
            </div>
          ) : generatedImage ? (
            <div className="relative h-full w-full flex flex-col items-center justify-center z-10 group">
              <img 
                src={generatedImage} 
                alt="Generated Spec Sheet" 
                className="max-h-[calc(100%-80px)] max-w-full object-contain shadow-2xl shadow-black/50 border border-xg-gray"
              />
              <button
                onClick={handleDownload}
                className="mt-6 bg-xg-red hover:bg-xg-red-hover text-white px-6 py-3 shadow-lg transition-all flex items-center gap-2 font-mono text-sm z-20"
                title="Download Image"
              >
                <Download className="w-4 h-4" />
                DOWNLOAD
              </button>
            </div>
          ) : (
            <div className="text-gray-600 flex flex-col items-center space-y-3 z-10">
              <Crosshair className="w-12 h-12 opacity-20" />
              <p className="font-mono text-sm tracking-widest">AGUARDANDO INPUT DE DESIGN</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
