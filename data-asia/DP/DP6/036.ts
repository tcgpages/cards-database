import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はなびらのトゲ" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくとねむりにする。自分の進化前に「スボミー」のカードがあるなら、コインがウラでも相手をどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690595,
				tcgplayer: 608209,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690595,
				tcgplayer: 608209,
			},
		},
	],
	rarity: "Common",
	dexId: [315],
}

export default card
