import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "ちょっきゅう" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン1匹に、20ダメージ。" },
		},
		{
			name: { ja: "チャージビーム" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュの雷エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690587,
				tcgplayer: 608234,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690587,
				tcgplayer: 608234,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
