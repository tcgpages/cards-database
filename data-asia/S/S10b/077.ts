import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "メルメタルV" },
	illustrator: "sadaji",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "アームチャージ" },
			damage: 50,
			cost: ["Metal", "Metal"],
			effect: { ja: "のぞむなら、自分の手札から鋼エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 140,
			cost: ["Metal", "Metal", "Metal"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576703 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [809],
}

export default card
