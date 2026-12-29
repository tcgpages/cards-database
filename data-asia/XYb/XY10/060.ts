import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ゴニョニョ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "危険を 察知すると ジェット機と 同じ 音量の 鳴き声を 上げて 敵を ひるませるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "りんしょう" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ワザ「りんしょう」を持つ自分のポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563002,
				tcgplayer: 602944,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563002 },
		},
	],
	rarity: "Common",
	dexId: [293],
}

export default card
