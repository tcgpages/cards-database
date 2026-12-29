import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "メガヒードランex" },
	illustrator: "Ultimateinudog",
	category: "Pokemon",
	hp: 300,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "こうみつどアーマー" },
			effect: { ja: "このポケモンのHPがまんたんの状態なら、このポケモンが相手のポケモンから受けるワザのダメージは「-60」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガンティックプレス" },
			damage: 140,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "次の自分の番、このポケモンの「ギガンティックプレス」のダメージは「+140」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [{ type: "holo" }],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [485],
}

export default card
