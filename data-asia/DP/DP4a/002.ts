import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "てんてきに みつからないように はっぱの うらや えだの すきまに かくれて しんかの ときを まつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },
	level: 9,

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: [],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-30」される。" },
		},
		{
			name: { ja: "どくえき" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698662,
				tcgplayer: 606767,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698662,
				tcgplayer: 606767,
			},
		},
	],
	rarity: "Common",
	dexId: [14],
}

export default card
