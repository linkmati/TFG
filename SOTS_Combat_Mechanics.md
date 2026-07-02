# Sons of the Sky (SOTS) - Combat and Core Mechanics Guide

This document provides a comprehensive, in-depth breakdown of the core resolution mechanics and the combat system for *Sons of the Sky* (v0.13), detailing how dice rolls, action economy, damage, and status effects interact.

---

## 1. Core Resolution Mechanic: The Dice & Hitos

### 1.1 Attributes and Dice Pools
The system primarily uses **6-sided dice (d6)**. Every test relies on one of the 9 Attributes (such as *Destreza*, *Fuerza*, *Agilidad*, etc.), which range from level 1 to 5 (or 6 for extreme cases). 
- **Rolling:** When you perform an action, you roll a number of d6s equal to your Attribute's level. 
- **Summing:** The result of your roll is the **sum** of all the dice rolled. For example, if you have *Fuerza 4*, you roll 4d6 and sum them up (maximum possible roll is 24).

### 1.2 Advantage and Disadvantage
- **Advantage (Ventaja):** Roll one extra d6 and discard the lowest die.
- **Disadvantage (Desventaja):** Roll one extra d6 and discard the highest die.

### 1.3 Hitos (Hits / Success Margin)
An *Hito* is a point of success measured by the difference between your roll and the target difficulty (or the opponent's opposed roll).
- **Hitos = Attacker's Sum - Defender's Sum (or Target Number).**
- Hitos determine the effectiveness of the action, how much damage is dealt, or how far an object is thrown.

### 1.4 Passive Stats (Tiradas Pasivas)
When a character is unaware, exposed, or chooses not to actively resist an action (saving their reactions), they use their passive attribute score.
- **Standard Passive:** Attribute Level × 2.
- **Celestial Passive:** Attribute Level × 3.

---

## 2. Action Economy and Turn Structure

### 2.1 Initiative
Combat order is determined by a **Willpower (Voluntad)** roll at the start of the first turn. The result is kept for the entire combat. Ties go to the character with the higher base Willpower.
- **Initiative Advantage:** You always have Advantage on defensive reactions against enemies with lower initiative than yours.
- **Delaying:** You may permanently lower your initiative during your turn (down to a minimum of your negative Willpower) to reposition yourself in the turn order for the next cycle.

### 2.2 Turn Flow
A Combat Cycle comprises everyone's turns. When your turn comes up, you follow these steps:
1. **Recover Stamina/Health:** Recover *Aguante* (AG), or *Puntos de Salud* (PS) if you are knocked down.
2. **Reduce Status Effects:** Lower active status effect accumulation counters by 1.
3. **Apply Damage/Environment:** Take damage from ongoing AoE effects, traps, or grabs.
4. **Take Actions:** Perform your Principal, Secondary, and Additional actions.
5. **Reduce Initiative:** (Optional) Lower your initiative for the next cycle.

### 2.3 The Action Types
Every character gets at least **2 actions per turn**:
- **Principal Action (AP):** Uses **100%** of your Attribute's dice. Movement = 6 squares.
- **Secondary Action (AS):** Uses **HALF** of your Attribute's dice (rounded up). Movement = 3 squares.

**Additional Actions (AA):** You can buy more actions by spending Stamina (*Aguante* or AG). 
- An extra AP costs **60 AG**. 
- An extra AS costs **20 AG**.
- **Carry Weight Limit:** Your maximum allowed AA depends on your loadout. (0-1 weight = 3 AA; up to half capacity = 2 AA; over half capacity = 1 AA).

### 2.4 Reactions
Reactions occur outside your normal turn phase (e.g., being attacked). 
- If you still have your unspent Secondary Action (AS), you **must** use it first to react. 
- If your AS is spent, you can use a Reaction.
- You **cannot** react more than once to the same single stimulus (e.g., if you get flanked, you cannot both turn around and dodge).

---

## 3. Combat & Attack Mechanics

### 3.1 Resolving an Attack
1. **Declaration:** Attacker declares target.
2. **Reaction Decision:** Defender decides if they will actively defend (using an Action/Reaction) or take it Passively.
3. **The Roll:** 
   - **Melee (CAC):** An opposed *Destreza* (Dexterity) roll. If the attacker wins, the difference equals their *Hitos de impacto*.
   - **Choque (Clash):** A tie in melee triggers an opposed *Fuerza* (Strength) roll. The loser is knocked prone (Derribo).
   - **Ranged:** The attacker rolls *Destreza* against a target difficulty that scales with distance. (Range 1 weapons add 1 difficulty per square, Range 2 add 1 per 2 squares). The target's Evasion is also added. Ranged attacks cannot be blocked or deflected normally; they must be dodged (unless using a shield).

### 3.2 Defensive Maneuvers
- **Esquivar (Dodge):** Roll *Agilidad* (Agility). You move 1 square out of the way. For every 6 hitos of success on your dodge, you may move 1 extra square.
- **Bloquear (Block):** Roll *Destreza*. If you succeed, you stop the attack but lose AG equal to 10 × the enemy weapon's weight (min 10). Shields prevent this AG drain.
- **Desviar (Deflect/Parry):** Roll *Destreza*. **High Risk/High Reward:** If your roll is lower than the attacker's, your defense is completely canceled and you take the full hit. If you win, the attacker loses 5 AG for every hito you scored over their roll.

### 3.3 Positioning Nuances
- **Flanking / Backstabs:** Attacking an enemy from behind (avoiding their zone of control) guarantees a **Critical Hit** and ignores evasion. The defender reacts with Disadvantage.
- **Retreating:** Stepping away from a melee engagement requires an action (moves 2 squares for AP, 1 for AS) to avoid an Attack of Opportunity. 
- **Attack of Opportunity:** If a character leaves melee without retreating properly, the enemy can react with an attack. The moving character must overcome a difficulty equal to 3× their Agility. If damaged, their movement is interrupted.

---

## 4. Damage and Health

When an attack connects, you look at the **Hitos de Impacto** to determine the Damage Tier, applying base weapon damage values.

### 4.1 Damage Tiers
- **Básico (Basic):** 1+ hitos. A standard superficial hit.
- **Agravado (Aggravated):** 6+ hitos. A brutal strike. This damage is **added** to the Basic damage.
- **Crítico (Critical):** 12+ hitos (or striking from behind/exposed). A precise lethal blow. Critical damage is guaranteed in these situations and adds onto whatever Basic/Aggravated damage was rolled.
- **Charged Attack:** Spend 20 AG before rolling. If the attack hits, the threshold for Aggravated damage is reduced to 1 hito (guaranteeing Basic + Aggravated on any hit).

### 4.2 Health (PS) vs Stamina (AG)
Characters have two resource pools: **Puntos de Salud (PS)** for life, and **Aguante (AG)** for stamina/energy. Different damage types interact with these differently:
- **Direct to PS:** Cortante (Slashing), Perforante (Piercing), Fuego (Fire), Hielo (Ice), Químico (Chemical), Arcano (Arcane). These bypass AG and directly harm health.
- **Depletes AG first:** Contundente (Bludgeoning), Eléctrico (Lightning), Psíquico (Psychic). These deplete Stamina first and only damage PS once AG is completely exhausted (sometimes dealing double damage to PS if it hits it).

*Note: Armor (Blindaje) and Resistances are subtracted from the raw damage before it affects PS or AG.*

### 4.3 Expuesto (Exposed Condition)
If a character's **AG drops to 0**, they become **Expuesto** (Exposed).
- They cannot move, attack, react, use evasion, or rotate until their next turn.
- **ALL attacks against them are guaranteed Critical Hits.**

---

## 5. Status Effects (Efectos de Estado)

Status effects build up over time and trigger dynamically. 
- **Accumulation:** Hitting an enemy with an effect adds a point. Effects trigger when they reach **3 points of accumulation**.
- **Decay:** Accumulation drops by 1 at the start of each turn. Once active, the effect remains until the counter hits 0. It cannot be stacked while active.
- **Resistance:** If the target's relevant Attribute level is higher than the incoming effect's power (e.g., Herida 4 vs Constitución 5), the effect is completely ignored.

**Status Categories:**
- **Corporales (Resisted by Constitución):** 
  - *Herida (Wound):* Taking/spending AG causes you to lose half that amount in PS.
  - *Parálisis (Paralysis):* Evasion drops to 0, movement drastically reduced, cannot dodge.
  - *Cansancio (Exhaustion):* AG recovery is capped at 1.
  - *Marca (Mark):* Threshold for Aggravated and Critical damage is reduced by 3 hitos.
  - *Fractura (Fracture):* All damage resistances are nullified.
- **Mentales (Resisted by Mente):**
  - *Confusión:* Dealing damage causes you to take half of that damage yourself.
  - *Aturdimiento (Stun):* Reactions and Additional Actions cost DOUBLE Aguante (AG).
- **Espirituales (Resisted by Voluntad):**
  - *Terror:* Any dice that roll a 1, 2, or 3 are instantly discarded.
  - *Debilidad (Weakness):* Your net outgoing damage is halved.