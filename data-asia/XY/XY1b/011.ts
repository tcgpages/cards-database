import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "バオッキー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "体の 中の 炎を 燃やして 頭や 尻尾から 火の粉を まき散らせて 敵を 焦がす。" },
	stage: "Stage1",
	evolveFrom: { ja: "バオップ" },

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564438,
				tcgplayer: 603191,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564438,
				tcgplayer: 603191,
			},
		},
	],
	rarity: "Common",
	dexId: [514],
}

export default card
