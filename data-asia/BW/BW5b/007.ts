import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "ブーバーが 深呼吸 すると 体のまわりに 陽炎ができ 姿は ぼやけて 見えにくくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マグマパンチ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569081,
				tcgplayer: 601500,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569081,
				tcgplayer: 601500,
			},
		},
	],
	rarity: "Common",
	dexId: [126],
}

export default card
