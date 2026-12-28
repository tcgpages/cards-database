import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "マメパト" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "街中で 暮らしている ポケモン。 人懐っこいので 公園や 広場に たくさん 集まってくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんしょパト" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から1枚見て、もとにもどす。のぞむなら、その山札を切ってよい。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563673,
				tcgplayer: 603852,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563673,
				tcgplayer: 603852,
			},
		},
	],
	rarity: "Common",
	dexId: [519],
}

export default card
