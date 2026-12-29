import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんぴのまもり" },
			effect: { ja: "このポケモンは、相手のポケモンexのワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "おきあがりアタック" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分にも、弱点・抵抗力に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765706,
				tcgplayer: 609270,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765706 },
		},
	],
	rarity: "Rare",
	dexId: [202],
}

export default card
