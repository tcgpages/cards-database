import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "バルチャイ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "翼は 小さく まだ 飛べない。 バルジーナが 集めてきた ガイコツで お尻を 守っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらみつける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562986,
				tcgplayer: 602928,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562986 },
		},
	],
	rarity: "Common",
	dexId: [629],
}

export default card
