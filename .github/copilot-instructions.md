# USDOX Landing Page - AI Coding Instructions

## ⚡ Quick Reference

**Helper Docs:**
- `QUICKSTART.md` - Step-by-step guide for all 4 versions
- `LANDING_VERSIONS.md` - Detailed comparison of implementations
- `COMPLETE_SUMMARY.md` - Feature matrix and build status
- `.github/instructions/copilot.md` - Strict execution rules (⚠️ OUTDATED - refers to old HTML-only implementation)

**When fixing issues:**
- **Act immediately** - don't ask for confirmation
- **Fix in place** - apply changes directly to the file
- **Preserve existing patterns** - don't refactor or modernize
- **Validate after** - ensure code still works

## Project Overview
Landing page for the USDOX Ecosystem showcasing TWUSD (TheUSDOX Wrapped Dollar), an ERC-20 token on Ethereum. This Next.js 15 project contains **4 distinct implementations** of the same landing page, each optimized for different use cases.

**Workspace Note:** The `my-web3-landing/` folder is an unused Next.js template - ignore it. Active codebase is in root `src/` directory.

## Architecture & Critical Context

### Multi-Version System (CRITICAL!)
This project contains **4 complete implementations** - understand which version you're working with:

**Version 1 (Primary):** `src/app/page.tsx` + `src/components/*`
- Modern React 19/Next.js 15 implementation with Framer Motion animations
- Uses Tailwind CSS 4, component architecture, TypeScript
- **Active implementation** - runs at `localhost:3000` with `npm run dev`

**Version 2 (Static):** `src/app/index.html`
- Enhanced static HTML with inline CSS and vanilla JavaScript
- Client-side Web3 via ethers.js CDN, no build step required
- Original implementation preserved, improved with animations

**Version 3 (Components):** Individual files in `src/components/`
- 7 modular, reusable React components (Hero, TokenInfo, WalletConnect, etc.)
- Import/compose as needed in any Next.js page
- Powers Version 1's `page.tsx`

**Version 4 (Light Theme):** `src/app/light-theme.html`
- Standalone light theme variant with blue/purple gradients
- Alternative static implementation for accessibility

### Tech Stack
- **Next.js 15.5.9** with React 19.2.3 (App Router)
- **TypeScript 5** with strict mode enabled  
- **Tailwind CSS 4** via PostCSS (used in Version 1/3 components)
- **Framer Motion 12.23.26** for animations (Version 1/3 only)
- **ethers.js 6.16.0** for blockchain interaction
- **ESLint 9** with Next.js config (flat config in `eslint.config.mjs`)
- **React Icons 5.5.0** for UI icons in components

### Decision: Which Version to Edit?
- **Adding features/animations?** → Edit Version 1 components in `src/components/`
- **Quick HTML tweaks?** → Edit Version 2 `src/app/index.html`
- **Creating new pages?** → Import from Version 3 component library
- **Accessibility variant?** → Modify Version 4 `src/app/light-theme.html`

## Key Files & Patterns

### Smart Contract Integration
The HTML includes inline JavaScript connecting to TWUSD token contract:
- **Contract Address**: `0x7BeB51807E3c8BdB10A2868bD51c2D9E1764925D`
- **Network**: Ethereum Mainnet
- **Functions**: `totalSupply()`, `balanceOf(address)` for live dashboard
- Uses `ethers.BrowserProvider` with MetaMask/Web3 wallet detection

### Branding & Assets
Three logos in `public/` directory:
- `theusdox-usdo-logo.png` - Main USDOX brand
- `TWUSD-logo.png` - Token logo  
- `usdoxcare-logo.png` - Community/care initiative logo

**Path inconsistency:** HTML versions reference `assets/logos/[filename]2.png` (with "2" suffix), while React components use proper Next.js image optimization with `/` paths.

## Component Architecture (Version 1 & 3)

### Available React Components
All components in `src/components/` are:
- **Client-side**: Use `"use client"` directive (required for Web3/animations)
- **Self-contained**: Import their own dependencies (ethers, framer-motion, react-icons)
- **Typed**: Full TypeScript with proper type definitions in `src/types/global.d.ts`

**Component Manifest:**
# Copilot / AI Agent Instructions — USDOX Landing

Short, actionable guide to be productive in this repository. Focus: make safe, minimal edits that follow the project's multi-version structure.

1) Big picture
- Primary app: Version 1 (React + Next.js) — source in `src/app/page.tsx` and component library in `src/components/`.
- Static HTML variants live in `src/app/index.html` and `src/app/light-theme.html` (Version 2 & 4). These are standalone and can be opened directly.
- Component library (Version 3) is in `src/components/` and is used by the primary Next.js page.

2) Safety rules (must follow)
- Do not upgrade or change core frameworks/versions (Next.js, React, TypeScript) unless explicitly requested.
- Do not add new top-level dependencies. Use existing stack: ethers.js, framer-motion, tailwind, react-icons.
- Preserve existing public assets and contract address: `0x7BeB51807E3c8BdB10A2868bD51c2D9E1764925D`.
- Avoid global refactors — make minimal, local edits preserving existing patterns and file/layout structure.

3) Where to edit for common tasks
- Add UI/animations or feature work: edit or add components under `src/components/` and import them in `src/app/page.tsx`.
- Quick static content or HTML-only fixes: edit `src/app/index.html` or `src/app/light-theme.html` directly.
- Token/ABI data: `contracts/twusd/abi.json` and `tokens/twusd/token-info.json`.

4) Project-specific patterns and examples
- Client components MUST include "use client" at top when using window, ethers, or framer-motion.
	Example:
	import { ethers } from 'ethers';
	// provider: const provider = new ethers.BrowserProvider(window.ethereum)
	// format: ethers.formatUnits(value, 6)
- Use the `@/*` import alias to reference `src/` files (configured in `tsconfig.json`).
- Tailwind utilities are used for styling in React components; static HTML files use inline styles.

5) Dev & debug commands
- npm run dev      # starts Next dev (serves Version 1 at localhost:3000)
- npm run build    # production build
- npm run start    # serve production build
- npm run lint     # run ESLint (flat config in eslint.config.mjs)

6) Integration points & gotchas
- Web3: components use ethers v6 — prefer BrowserProvider and formatUnits with 6 decimals for TWUSD.
- Logo path differences: React uses `/theusdox-usdo-logo.png` (public/) while legacy HTML uses `assets/logos/*2.png`.
- HTML files reference a PDF `TWUSD-Token-Disclosure.pdf` that may be missing; add to `public/` if needed.

7) Files to review when taking a task
- `src/app/page.tsx`, `src/components/*` — primary UI
- `src/app/index.html`, `src/app/light-theme.html` — standalone HTML variants
- `contracts/twusd/abi.json`, `tokens/twusd/token-info.json` — on-chain integration data
- `postcss.config.js`, `tailwind.config.ts`, `eslint.config.mjs` — build/lint behavior

8) Completion criteria (practical)
- For component work: `npm run dev` loads without console errors and UI reflects changes in `src/app/page.tsx`.
- For HTML edits: open `src/app/index.html` in a browser; totalSupply() must load on page load (when possible) and wallet connect returns balance.

If anything here is unclear or you want stricter constraints for a specific task (e.g., only edit HTML), tell me which mode to enforce and I will tighten the rules.
