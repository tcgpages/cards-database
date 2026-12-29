import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "クレセリアEX" },
	illustrator: "5ban Graphics",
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
				cardmarket: 568758,
				tcgplayer: 601589,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568758 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [488],
}

export default card
