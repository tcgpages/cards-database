import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "しゃく熱の 炎を 吹きだすと 体の 周りに 陽炎が でき ブーバーの 姿が ぼやける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マグマパンチ" },
			damage: 40,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567908 },
		},
	],
	rarity: "None",
	dexId: [126],
}

export default card
