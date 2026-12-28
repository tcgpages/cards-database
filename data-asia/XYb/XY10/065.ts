import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "チラチーノの 体は 特別な 油で 覆われており パンチなど 相手の 攻撃を 受け流す。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "ほしがる" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見て、その中から1枚選び、相手の山札の下にもどす。" },
		},
		{
			name: { ja: "とっておき" },
			damage: 60,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563007 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563007 },
		},
	],
	rarity: "Common",
	dexId: [573],
}

export default card
