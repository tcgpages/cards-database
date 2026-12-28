import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "ゆきの おおい ちほうに せいそく。 じゅもくに ツメで サインを えがき なかまに あいずを おくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "スナッチクロー" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手の手札を見て、その中のカードを1枚トラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。このワザのダメージは、弱点・抵抗力と、ダメージを受けるポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669043,
				tcgplayer: 608835,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669043 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669043 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669043 },
		},
	],
	rarity: "Rare",
	dexId: [461],
}

export default card
