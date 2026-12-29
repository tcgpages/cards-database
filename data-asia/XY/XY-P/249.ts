import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の アームから 体内の 水蒸気を 噴射する。 山 ひとつ 吹き飛ばす 威力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パワーヒーター" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "自分のベンチポケモンを2匹選び、トラッシュから炎エネルギーを、選んだポケモンにそれぞれ1枚ずつつける。" },
		},
		{
			name: { ja: "ばくねつほう" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602153,
				cardmarket: 553958,
			},
		},
	],
	rarity: "Promo",
	dexId: [721],
}

export default card
