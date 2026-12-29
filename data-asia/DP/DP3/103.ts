import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "かたい カラの なかでは さいぼうが へんかを はじめている。しんかする しゅんかんに カラが はがれおちる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },
	level: 32,

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分が使う「プロテクトチャージ」のダメージは「80」になる。" },
		},
		{
			name: { ja: "プロテクトチャージ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザによるダメージは、「-30」される。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698886,
				tcgplayer: 605968,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698886,
				tcgplayer: 605968,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [372],
}

export default card
