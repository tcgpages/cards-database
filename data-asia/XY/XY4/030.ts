import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ズバット" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "口から 出す 超音波で 両目が なくても まわりの 障害物を 察知できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょくげきひこう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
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
				cardmarket: 563988,
				tcgplayer: 603640,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563988,
				tcgplayer: 603640,
			},
		},
	],
	rarity: "Common",
	dexId: [41],
}

export default card
