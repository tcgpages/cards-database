import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "サンダースEX" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "スピードスター" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
		{
			name: { ja: "フラッシュレイ" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンはたねポケモンからワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602099,
				cardmarket: 553683,
			},
		},
	],
	rarity: "Promo",
	dexId: [135],
}

export default card
