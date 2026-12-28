import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ひづめから 水を 吹き出すことで 水面を 滑るように 移動。 得意の 足技で 戦う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきあげる" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ハイドロキック" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 714531,
				cardmarket: 568899,
			},
		},
	],
	rarity: "None",
	dexId: [647],
}

export default card
