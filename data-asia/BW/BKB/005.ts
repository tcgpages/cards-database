import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "３匹の コイルが つながって 強くなった 電磁波は 周りの 水分を 乾燥 させるほど。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	attacks: [
		{
			name: { ja: "はねとばす" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604957,
				cardmarket: 568017,
			},
		},
	],
	rarity: "None",
	dexId: [82],
}

export default card
