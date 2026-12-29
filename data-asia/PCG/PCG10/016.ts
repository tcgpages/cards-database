import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "オムナイト" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "なにかの化石" },

	attacks: [
		{
			name: { ja: "よびさます" },
			cost: ["Water"],
			effect: {
				ja: "自分の山札から、「オムナイト」「カブト」「プテラ」「リリーラ」「アノプス」のうち、2枚までを選び出し、自分のベンチに出す。その後、その山札を切る。（このワザによって場に出した「進化カード」は、「たねポケモン」としてあつかわれる。）",
			},
		},
		{
			name: { ja: "マッドショット" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765691 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765691 },
		},
	],
	rarity: "Common",
	dexId: [138],
}

export default card
