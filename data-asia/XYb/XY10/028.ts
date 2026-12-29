import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "バネブー" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "尻尾で 飛び跳ねて 心臓を 動かしている。 パールルの 作った 真珠を 頭に 乗せている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ロケットジャンプ" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562970,
				tcgplayer: 602912,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562970 },
		},
	],
	rarity: "Common",
	dexId: [325],
}

export default card
