import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "うごくものを つい おってしまう。 じぶんの しっぽを おいかけて おなじ ばしょを グルグル まわる。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 698411,
				tcgplayer: 607000,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698411,
				tcgplayer: 607000,
			},
		},
	],
	rarity: "Common",
	dexId: [300],
}

export default card
