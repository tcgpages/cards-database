import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "複数の コイルが 連結して 強力な 磁力線と 高電圧を 放射する。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },
	level: 30,

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "じばく" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562492,
				tcgplayer: 606123,
			},
		},
	],
	rarity: "Rare",
	dexId: [82],
}

export default card
