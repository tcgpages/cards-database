import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "メタグロスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 250,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ジオテックシステム" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュにある超または鋼エネルギーを1枚、バトルポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガハンマー" },
			damage: 150,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ギガハンマー」が使えない。" },
		},
		{
			name: { ja: "アルゴリズムGX" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にある好きなカードを5枚まで、手札に加える。そして山札を切る。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564960,
				tcgplayer: 599298,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [376],
}

export default card
