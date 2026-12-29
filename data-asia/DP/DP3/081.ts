import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "さばくに つくった すりばちがたの あなの そこで えものが はまって おちてくるのを まちつづける。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "あなにさそう" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "すなじごく" },
			damage: 10,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698853,
				tcgplayer: 605985,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698853,
				tcgplayer: 605985,
			},
		},
	],
	rarity: "Common",
	dexId: [328],
}

export default card
