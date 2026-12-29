import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "自分が 傷ついても 気にせず 集団で 全身の 刃物を 食いこませ 相手を 攻撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげきしれい" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分の場の「コマタナ」の数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562590,
				tcgplayer: 603303,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562590 },
		},
	],
	rarity: "Common",
	dexId: [624],
}

export default card
