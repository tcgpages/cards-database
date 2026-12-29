import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "子供が 生まれたときに しぼられた ミルクには いつもより 栄養が たっぷり つまっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひゃくにんりき" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分のベンチに2進化ポケモンがいるなら、70ダメージを追加。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792353,
				tcgplayer: 606460,
			},
		},
	],
	rarity: "None",
	dexId: [241],
}

export default card
