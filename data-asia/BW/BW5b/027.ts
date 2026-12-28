import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ダンゴロ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "１００年前の 大地震のときに 地割れから 発見された。 体内に エネルギーコアを 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ストーンエッジ" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569101,
				tcgplayer: 601504,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569101,
				tcgplayer: 601504,
			},
		},
	],
	rarity: "Common",
	dexId: [524],
}

export default card
