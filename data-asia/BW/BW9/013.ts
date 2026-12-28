import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "人の 言葉を 理解する 高い 知能を持ち 背中に 人を乗せて 海を泳ぐのが 好きな ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あらいおとす" },
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567525,
				tcgplayer: 602743,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567525,
				tcgplayer: 602743,
			},
		},
	],
	rarity: "Common",
	dexId: [131],
}

export default card
