import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "子供が 生まれたときに しぼられた ミルクには いつもより 栄養が たっぷり つまっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヒップドロップ" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564580,
				tcgplayer: 606203,
			},
		},
	],
	rarity: "None",
	dexId: [241],
}

export default card
