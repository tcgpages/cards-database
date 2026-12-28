import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヌメイル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "４本の ツノは 高性能の レーダー。 耳や 鼻の かわりに 音や においを 感じ取る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒスイ ヌメイル" },

	attacks: [
		{
			name: { ja: "あわ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "とかす" },
			damage: 20,
			cost: ["Water", "Fairy"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563571,
				tcgplayer: 603977,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563571,
				tcgplayer: 603977,
			},
		},
	],
	rarity: "Common",
	dexId: [705],
}

export default card
