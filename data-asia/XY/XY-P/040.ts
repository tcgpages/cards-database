import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "まだ 上手に 泳げず 転がったほうが 速く 動ける。 うれしいと みんなで 手をたたく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイスボール" },
			damage: 20,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601945,
				cardmarket: 552899,
			},
		},
	],
	rarity: "Promo",
	dexId: [363],
}

export default card
