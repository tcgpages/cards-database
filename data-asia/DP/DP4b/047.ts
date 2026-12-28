import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Kenkichi Toyama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "つぶらな ひとみが ゆれるとき だれもが ねむくなってしまう こもりうたを うたいはじめる。" },
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "みつめる" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ふくらむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698637,
				tcgplayer: 606842,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698637,
				tcgplayer: 606842,
			},
		},
	],
	rarity: "Common",
	dexId: [39],
}

export default card
