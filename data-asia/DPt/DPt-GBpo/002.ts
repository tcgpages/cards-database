import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "りょうての どくの せいぶんは それぞれ ちがう しゅるいだが どっちを さされても しにかける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },
	level: 25,

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "どくのたね" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678430,
				tcgplayer: 608987,
			},
		},
	],
	rarity: "None",
	dexId: [407],
}

export default card
