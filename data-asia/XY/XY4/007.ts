import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ハハコモリ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "幼い ポケモンを みつけると 口から 出す 粘着糸で 葉っぱの 服を 縫ってあげる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クルマユ" },

	attacks: [
		{
			name: { ja: "コーディネート" },
			cost: ["Grass"],
			effect: {
				ja: "「ポケモンのどうぐ」がついていない自分のベンチポケモンを2匹まで選ぶ。その後、選んだ数ぶんまでの「ポケモンのどうぐ」を自分の山札から選び、選んだポケモンそれぞれにつける。そして山札を切る。",
			},
		},
		{
			name: { ja: "リーフストーム" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分の草ポケモン全員のHPを、それぞれ「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563965,
				tcgplayer: 603594,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563965 },
		},
	],
	rarity: "Uncommon",
	dexId: [542],
}

export default card
