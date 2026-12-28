import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "空中に 浮いたまま 移動して 左右の ユニットから 電磁波などを 放射する。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "でんじは" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "じばく" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562491,
				tcgplayer: 606122,
			},
		},
	],
	rarity: "Common",
	dexId: [81],
}

export default card
