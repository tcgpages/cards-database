import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	attacks: [
		{
			name: { ja: "ヨガのポーズ" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加する。" },
		},
		{
			name: { ja: "チャクラ" },
			damage: "10+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手の手札の枚数×10ダメージを追加する。" },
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
				cardmarket: 784064,
				tcgplayer: 612504,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784064,
				tcgplayer: 612504,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [308],
}

export default card
