import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "忠実な 性格で 親の トレーナーを 守るため 必死に 相手に 吠えかかる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あたためる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681832,
				tcgplayer: 594010,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [58],
}

export default card
