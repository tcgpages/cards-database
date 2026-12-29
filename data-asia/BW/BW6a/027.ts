import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "クレセリアEX" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "きらめくりゅうし" },
			effect: { ja: "ポケモンチェックのたび、このポケモンのHPを「10」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコディフェンダー" },
			damage: 90,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568612,
				tcgplayer: 601576,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568612 },
		},
	],
	rarity: "Rare",
	dexId: [488],
}

export default card
