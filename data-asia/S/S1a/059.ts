import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ホルビー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "耳で 穴を 掘るのが 得意。 地下１０メートルに とどく 巣穴を 一晩で つくってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほるほる" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "とびだしヘッド" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570242 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [659],
}

export default card
