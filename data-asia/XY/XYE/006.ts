import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "２本の 尻尾の 先を 相手に 押し当てて ２万ボルト以上の 電流を 流して 攻撃。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "エレキスラッグ" },
			damage: 90,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563455,
				tcgplayer: 605283,
			},
		},
	],
	rarity: "None",
	dexId: [466],
}

export default card
