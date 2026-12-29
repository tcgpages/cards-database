import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "マギアナ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "金属質の 体の マギアナは ５００年前に 人の手によって 生み出された 人造ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アシストギア" },
			cost: ["Metal"],
			effect: { ja: "自分の山札からグッズを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ギアスマッシュ" },
			damage: "50+",
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602172,
				cardmarket: 554053,
			},
		},
	],
	rarity: "Promo",
	dexId: [801],
}

export default card
