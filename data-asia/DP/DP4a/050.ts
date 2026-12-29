import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ちいさな ポケモンが にげだすほどの こわいかおが ぎゃくに かわいいと じょせいに にんきの ポケモン。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 698710,
				tcgplayer: 606796,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698710,
				tcgplayer: 606796,
			},
		},
	],
	rarity: "Common",
	dexId: [209],
}

export default card
