import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ミジュマル" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "お腹の ホタチで 戦う。 攻撃を 受け止めてから すかさず 切りつけて 反撃するのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562633,
				tcgplayer: 603237,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562633 },
		},
	],
	rarity: "Common",
	dexId: [501],
}

export default card
