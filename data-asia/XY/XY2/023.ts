import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "２本の 尻尾を スクリューの ように 回して 泳ぐ。 潜る ときは 浮き袋が しぼむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 564326,
				tcgplayer: 603330,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564326 },
		},
	],
	rarity: "Common",
	dexId: [418],
}

export default card
