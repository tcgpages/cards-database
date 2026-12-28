import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "洞窟の 奥深くで 暮らし 生態系を 破壊する者を 監視していると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じひびき" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ジオストライク" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560396,
				tcgplayer: 606059,
			},
		},
	],
	rarity: "None",
	dexId: [718],
}

export default card
