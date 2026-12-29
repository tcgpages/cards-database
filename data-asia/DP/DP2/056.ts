import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ニドクイン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "よろいのように かたい ウロコが ぜんしんを つつむ。すあなの こどもを いのちがけで まもる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーナ" },
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "マザーフェロモン" },
			effect: { ja: "自分の場の「ニドラン♀」「ニドリーナ」「ニドラン♂」「ニドリーノ」「ニドキング」全員のワザエネルギーは、それぞれ無エネルギー1個ぶんずつ少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "いっきかせい" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数が、相手のベンチポケモンの数以下なら、このワザのダメージは「50」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699050,
				tcgplayer: 605833,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699050,
				tcgplayer: 605833,
			},
		},
	],
	rarity: "Rare",
	dexId: [31],
}

export default card
