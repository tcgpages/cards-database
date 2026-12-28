import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウ" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "からだは なないろに かがやき とんだあとに にじが できると しんわに のこされている ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "せいなるほのお" },
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン1匹に、80ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608587,
				cardmarket: 566188,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
