import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ユキカブリ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "かくれる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "こなゆき" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690580,
				tcgplayer: 608221,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690580,
				tcgplayer: 608221,
			},
		},
	],
	rarity: "Common",
	dexId: [459],
}

export default card
