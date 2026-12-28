import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ハイパーポンプ" },
			damage: "20+",
			cost: ["Colorless"],
		},
		{
			name: { ja: "ウォータークラッシュ" },
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784252,
				tcgplayer: 612873,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784252,
				tcgplayer: 612873,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [260],
}

export default card
