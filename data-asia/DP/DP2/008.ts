import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "イトマル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "ほそくて じょうぶな いとを はりめぐらして わなを しかける。 えものが かかるまで じっと まつ。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "かこいこむ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "ダブルひっかき" },
			damage: "20×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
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
				cardmarket: 699002,
				tcgplayer: 605762,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699002,
				tcgplayer: 605762,
			},
		},
	],
	rarity: "Common",
	dexId: [167],
}

export default card
