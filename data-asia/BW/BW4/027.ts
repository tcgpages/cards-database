import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "仲間を 応援する 習性。 負けそうになると 体から 出す 火花の 数が どんどん 増える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マイナスイオン" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンが使うワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "エレキシャワー" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569260,
				tcgplayer: 601403,
			},
		},
	],
	rarity: "Common",
	dexId: [312],
}

export default card
